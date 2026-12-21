import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Sign in first" }, { status: 401 });
  const { name, target } = await req.json();
  const sql = db();
  const [{ n }] = await sql`select count(*)::int n from runs where user_id=${userId} and created_at > now() - interval '1 day'`;
  if (n >= 20) return Response.json({ error: "Daily limit of 20 runs reached" }, { status: 429 });
  const [run] = await sql`insert into runs (user_id,name,target)
    values (${userId}, ${String(name || "Untitled").slice(0, 80)}, ${String(target || "demo").slice(0, 200)}) returning id`;
  return Response.json(run);
}
