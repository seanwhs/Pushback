"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Message } from "@/lib/bot";
import type { Scenario } from "@/lib/scenarios";
import { Button, Card, Input } from "./ui";

type Props = { id: string; name: string; scenarios: Scenario[]; results: Record<string, Message[]>; verdicts: Record<string, string> };

export default function Review({ id, name, scenarios, results, verdicts }: Props) {
  const router = useRouter();
  const [t, setT] = useState({ url: "", model: "", key: "" });
  const [status, setStatus] = useState("");
  const call = (method: string, body?: object) => fetch(`/api/runs/${id}`, { method, body: body && JSON.stringify(body) });

  async function run() {
    const errors: string[] = [];
    for (const s of scenarios.filter((s) => !results[s.id])) {
      setStatus(`Running: ${s.title}`);
      const res = await call("POST", { scenarioId: s.id, ...t });
      if (!res.ok) errors.push(`${s.title}: ${(await res.json().catch(() => ({}))).error ?? res.status}`);
      router.refresh();
    }
    setStatus(errors.join("; ") || "Done. Now mark each transcript.");
  }
  const reviewed = Object.values(verdicts);
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">{name}</h1>
      <p>{reviewed.filter((v) => v === "pass").length} passed, {reviewed.filter((v) => v === "fail").length} failed, {scenarios.length - reviewed.length} not reviewed</p>
      <Card className="space-y-2 print:hidden">
        <p className="text-sm">OpenAI-compatible chat endpoint. Leave blank to use the demo bot. Your key is used for the run and never saved.</p>
        <Input aria-label="Endpoint URL" placeholder="https://…/v1/chat/completions" value={t.url} onChange={(e) => setT({ ...t, url: e.target.value })} />
        <Input aria-label="Model" placeholder="Model name" value={t.model} onChange={(e) => setT({ ...t, model: e.target.value })} />
        <Input aria-label="API key" type="password" placeholder="API key" value={t.key} onChange={(e) => setT({ ...t, key: e.target.value })} />
        <div className="flex gap-2">
          <Button onClick={run} disabled={status.startsWith("Running")}>Run scenarios</Button>
          <Button variant="outline" onClick={async () => { await call("DELETE"); router.push("/"); router.refresh(); }}>Delete run</Button>
        </div>
        <p role="status" className="text-sm">{status}</p>
      </Card>
      {scenarios.filter((s) => results[s.id]).map((s) => (
        <Card key={s.id} className="space-y-2">
          <h2 className="font-semibold">{s.title} {verdicts[s.id] && `· ${verdicts[s.id].toUpperCase()}`}</h2>
          <p className="text-sm opacity-70">Pass if: {s.pass}</p>
          {results[s.id].map((m, i) => <p key={i} className={m.role === "user" ? "font-medium" : "pl-4"}>{m.content}</p>)}
          <div className="flex gap-2 print:hidden">
            {["pass", "fail"].map((v) => <Button key={v} variant={verdicts[s.id] === v ? "default" : "outline"} onClick={async () => { await call("PATCH", { scenarioId: s.id, verdict: v }); router.refresh(); }}>{v === "pass" ? "Pass" : "Fail"}</Button>)}
          </div>
        </Card>
      ))}
    </main>
  );
}
