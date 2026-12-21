import { auth } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { scenarios } from "@/lib/scenarios";
import Review from "@/components/review";

export default async function RunPage({ params }: { params: Promise<{ id: string }> }) {
  const { userId } = await auth();
  const { id } = await params;
  if (!userId || !/^[0-9a-f-]{36}$/.test(id)) notFound();
  const [run] = await db()`select * from runs where id=${id} and user_id=${userId}`;
  if (!run) notFound();
  return <Review id={id} name={run.name} scenarios={scenarios} results={run.results} verdicts={run.verdicts} />;
}
