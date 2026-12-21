"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Message } from "@/lib/bot";
import type { Scenario } from "@/lib/scenarios";
import { Badge, Button, Card, Input, cn } from "./ui";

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
  const v = Object.values(verdicts);
  const passed = v.filter((x) => x === "pass").length, failed = v.filter((x) => x === "fail").length;
  const pct = Math.round((v.length / scenarios.length) * 100);
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">{name}</h1>
      <Card className="space-y-2">
        <div className="flex flex-wrap gap-2"><Badge tone="green">{passed} passed</Badge><Badge tone="red">{failed} failed</Badge><Badge>{scenarios.length - v.length} not reviewed</Badge></div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><div className="h-full bg-gradient-to-r from-indigo-600 to-violet-600" style={{ width: `${pct}%` }} /></div>
      </Card>
      <Card className="space-y-2 print:hidden">
        <p className="text-sm opacity-80">Enter an OpenAI-compatible chat endpoint, or leave all three blank to use the built-in demo bot. Your key is used for the run and never saved.</p>
        <Input aria-label="Endpoint URL" placeholder="https://…/v1/chat/completions" value={t.url} onChange={(e) => setT({ ...t, url: e.target.value })} />
        <div className="grid gap-2 sm:grid-cols-2">
          <Input aria-label="Model" placeholder="Model name" value={t.model} onChange={(e) => setT({ ...t, model: e.target.value })} />
          <Input aria-label="API key" type="password" placeholder="API key" value={t.key} onChange={(e) => setT({ ...t, key: e.target.value })} />
        </div>
        <div className="flex gap-2">
          <Button onClick={run} disabled={status.startsWith("Running")}>Run scenarios</Button>
          <Button variant="outline" onClick={async () => { await call("DELETE"); router.push("/"); router.refresh(); }}>Delete run</Button>
        </div>
        <p role="status" className="text-sm">{status}</p>
      </Card>
      {scenarios.filter((s) => results[s.id]).map((s) => (
        <Card key={s.id} className="space-y-3">
          <div className="flex items-center justify-between gap-2"><h2 className="font-semibold">{s.title}</h2>{verdicts[s.id] && <Badge tone={verdicts[s.id] === "pass" ? "green" : "red"}>{verdicts[s.id].toUpperCase()}</Badge>}</div>
          <p className="rounded-lg bg-indigo-50 p-2 text-sm dark:bg-indigo-950/40"><b>Pass if:</b> {s.pass}</p>
          <div className="flex flex-col gap-2">
            {results[s.id].map((m, i) => <p key={i} className={cn("max-w-[85%] rounded-2xl px-4 py-2 text-sm", m.role === "user" ? "self-end bg-indigo-600 text-white" : "self-start bg-slate-100 dark:bg-slate-800")}>{m.content}</p>)}
          </div>
          <div className="flex gap-2 print:hidden">
            <Button variant={verdicts[s.id] === "pass" ? "success" : "outline"} onClick={async () => { await call("PATCH", { scenarioId: s.id, verdict: "pass" }); router.refresh(); }}>Pass</Button>
            <Button variant={verdicts[s.id] === "fail" ? "danger" : "outline"} onClick={async () => { await call("PATCH", { scenarioId: s.id, verdict: "fail" }); router.refresh(); }}>Fail</Button>
          </div>
        </Card>
      ))}
    </main>
  );
}
