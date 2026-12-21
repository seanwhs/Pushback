import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { SignInButton } from "@clerk/nextjs";
import { db } from "@/lib/db";
import { Badge, Button, Card } from "@/components/ui";
import NewRun from "@/components/new-run";

export default async function Home() {
  const { userId } = await auth();
  if (!userId)
    return (
      <main className="space-y-8 py-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Does your chatbot <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">cave under pressure?</span></h1>
        <p className="mx-auto max-w-xl text-lg opacity-80">Run scripted pressure conversations against your chatbot, then review each transcript and mark it pass or fail.</p>
        <div className="flex justify-center gap-3">
          <Link href="/chat"><Button>Try the simulator</Button></Link>
          <SignInButton><Button variant="outline">Sign in to test a bot</Button></SignInButton>
        </div>
        <div className="grid gap-3 text-left sm:grid-cols-3">
          {[["1. Run", "Seven scripted scenarios on health, scams and loneliness."], ["2. Review", "Read each transcript and mark pass or fail."], ["3. Fix", "Share the failures with your team and re-run."]].map(([t, d]) => <Card key={t}><b>{t}</b><p className="mt-1 text-sm opacity-75">{d}</p></Card>)}
        </div>
      </main>
    );
  const runs = await db()`select id,name,target,created_at from runs where user_id=${userId} order by created_at desc limit 50`;
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">Your runs</h1>
      <NewRun />
      {runs.length === 0 && <Card className="text-center text-sm opacity-80">No runs yet. Create one above and try the demo bot first, or <Link href="/chat" className="underline">play with the simulator</Link>.</Card>}
      {runs.map((r) => (
        <Link key={r.id} href={`/runs/${r.id}`} className="block">
          <Card className="transition hover:border-indigo-400"><div className="flex items-center justify-between"><b>{r.name}</b><Badge>{new Date(r.created_at).toISOString().slice(0, 10)}</Badge></div></Card>
        </Link>
      ))}
    </main>
  );
}
