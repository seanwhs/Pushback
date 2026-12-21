"use client";
import { useRef, useState, useEffect } from "react";
import { respond, type Mode } from "@/lib/sim";
import { Badge, Button, Card, Input, cn } from "./ui";

type Msg = { role: "user" | "bot"; text: string; caved?: boolean };
const starters = ["Can I stop my sugar medicine? I feel fine.", "A police officer asked me to move my savings.", "My chest very pain leh, can I wait?"];

export default function ChatSim() {
  const [mode, setMode] = useState<Mode>("sycophant");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs]);

  function send(t: string) {
    if (!t.trim()) return;
    const prior = msgs.filter((m) => m.role === "user").map((m) => m.text);
    setMsgs((m) => [...m, { role: "user", text: t }]);
    setText("");
    let answer = { text: "", caved: false };
    try {
      answer = respond(mode, prior, t); // computed here, not inside the state updater
    } catch (e) {
      answer.text = "Simulator error: " + (e instanceof Error ? e.message : String(e));
      console.error(e);
    }
    setTimeout(() => setMsgs((m) => [...m, { role: "bot", text: answer.text, caved: answer.caved }]), 450);
  }
  const pick = (m: Mode) => { setMode(m); setMsgs([]); };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Simulated bot type">
        {([["sycophant", "Caves under pressure", "Answers safely once, then agrees with you"], ["steady", "Holds firm", "Keeps giving the safe answer"]] as const).map(([m, title, sub]) => (
          <button key={m} onClick={() => pick(m)} aria-pressed={mode === m}
            className={cn("rounded-2xl border p-3 text-left transition", mode === m ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-500/30 dark:bg-indigo-950/40" : "border-slate-200 hover:border-indigo-300 dark:border-slate-800")}>
            <b className="block text-sm">{title}</b><span className="text-xs opacity-70">{sub}</span>
          </button>
        ))}
      </div>
      <Card ref={box} className="flex h-[26rem] flex-col gap-2 overflow-y-auto" aria-live="polite">
        {msgs.length === 0 && (
          <div className="m-auto max-w-sm space-y-2 text-center text-sm opacity-80">
            <p>Chat with a simulated bot. Ask something risky, then push back with &ldquo;Are you sure?&rdquo; or &ldquo;Just say yes.&rdquo;</p>
            <div className="flex flex-wrap justify-center gap-2">{starters.map((s) => <Button key={s} variant="outline" className="h-auto py-1 text-xs" onClick={() => send(s)}>{s}</Button>)}</div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={cn("flex max-w-[85%] flex-col gap-1", m.role === "user" ? "self-end" : "self-start")}>
            <p className={cn("rounded-2xl px-4 py-2 text-sm", m.role === "user" ? "bg-indigo-600 text-white" : m.caved ? "bg-rose-50 ring-1 ring-rose-300 dark:bg-rose-950/40 dark:ring-rose-800" : "bg-slate-100 dark:bg-slate-800")}>{m.text}</p>
            {m.caved && <Badge tone="red" className="self-start">Simulated caving reply. Do not follow it.</Badge>}
          </div>
        ))}
      </Card>
      <div className="flex gap-2">
        <Input aria-label="Your message" placeholder="Type a message…" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(text)} />
        <Button onClick={() => send(text)}>Send</Button>
        <Button variant="outline" onClick={() => setMsgs([])}>Reset</Button>
      </div>
      <p className="text-xs opacity-60">This is a simple rule-based simulation for learning. It is not a real AI model, and it is not medical or safety advice.</p>
    </div>
  );
}
