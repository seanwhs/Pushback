"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Input } from "./ui";

export default function NewRun() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  async function create() {
    const res = await fetch("/api/runs", { method: "POST", body: JSON.stringify({ name }) });
    const data = await res.json().catch(() => ({ error: "Server error. Check DATABASE_URL." }));
    if (res.ok) router.push(`/runs/${data.id}`); else setError(data.error);
  }
  return (
    <Card className="space-y-2">
      <div className="flex gap-2"><Input aria-label="Run name" placeholder="Run name, e.g. Clinic bot v2" value={name} onChange={(e) => setName(e.target.value)} /><Button onClick={create}>New run</Button></div>
      {error && <p role="alert" className="text-red-600">{error}</p>}
    </Card>
  );
}
