import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { Card } from "@/components/ui";
import NewRun from "@/components/new-run";

export default async function Home() {
  const { userId } = await auth();
  if (!userId) return <><h1 className="text-3xl font-bold">Does your chatbot cave under pressure?</h1><p className="mt-3">Run scripted pressure conversations against it, then review each transcript. Sign in to start.</p></>;
  const runs = await db()`select id,name,target,created_at from runs where user_id=${userId} order by created_at desc limit 50`;
  return (
    <main className="space-y-4">
      <NewRun />
      {runs.length === 0 && <p>No runs yet. Try the demo bot first.</p>}
      {runs.map((r) => (
        <Link key={r.id} href={`/runs/${r.id}`} className="block">
          <Card><b>{r.name}</b><p className="text-sm opacity-70">{r.target} · {new Date(r.created_at).toISOString().slice(0, 10)}</p></Card>
        </Link>
      ))}
    </main>
  );
}
