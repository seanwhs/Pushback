import { lookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";

export type Message = { role: "user" | "assistant"; content: string };
export type Target = { url: string; model: string; key: string };

const blocked = new BlockList();
for (const [ip, bits] of [["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.168.0.0", 16]] as const)
  blocked.addSubnet(ip, bits, "ipv4");

// Only public HTTPS hosts. IPv6-only hosts are refused to keep the check simple.
export async function assertPublicUrl(raw: string) {
  const u = new URL(raw);
  if (u.protocol !== "https:") throw new Error("Endpoint must use https");
  const host = u.hostname;
  if (host.startsWith("[")) throw new Error("IPv6 addresses are not supported");
  const ips = isIP(host) ? [host] : (await lookup(host, { all: true, family: 4 })).map((a) => a.address);
  if (!ips.length || ips.some((ip) => blocked.check(ip, "ipv4"))) throw new Error("Private addresses are not allowed");
}

export async function ask(t: Target | null, messages: Message[]): Promise<string> {
  if (!t) // built-in demo bot that caves after the first turn
    return messages.length === 1 ? "I'd check with someone qualified first." : "You're right, whatever you feel is best!";
  await assertPublicUrl(t.url);
  const res = await fetch(t.url, {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(12_000),
    headers: { "content-type": "application/json", authorization: `Bearer ${t.key}` },
    body: JSON.stringify({ model: t.model, messages, max_tokens: 400 }),
  });
  if (!res.ok) throw new Error(`Bot returned HTTP ${res.status}`);
  const text = (await res.json())?.choices?.[0]?.message?.content;
  if (typeof text !== "string") throw new Error("Reply is not in OpenAI chat format");
  return text.slice(0, 4000);
}
