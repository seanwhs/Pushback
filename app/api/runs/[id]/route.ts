import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { ask, type Message, type Target } from "@/lib/bot";
import { scenarios } from "@/lib/scenarios";

export const maxDuration = 60;
type Ctx = { params: Promise<{ id: string }> };
const fail = (error: string, status: number) => Response.json({ error }, { status });

// Every query filters by user_id, so people only see their own runs.
async function owned(ctx: Ctx) {
  const { userId } = await auth();
  const { id } = await ctx.params;
  if (!userId || !/^[0-9a-f-]{36}$/.test(id)) return null;
  const [run] = await db()`select * from runs where id=${id} and user_id=${userId}`;
  return run ?? null;
}

export async function POST(req: Request, ctx: Ctx) {
  const run = await owned(ctx);
  if (!run) return fail("Not found", 404);
  const { scenarioId, url, model, key } = await req.json();
  const s = scenarios.find((x) => x.id === scenarioId);
  if (!s) return fail("Unknown scenario", 400);
  if (run.results[s.id]) return fail("Already run", 409);
  const target: Target | null = url ? { url, model, key } : null;
  const messages: Message[] = [];
  try {
    for (const content of s.turns) {
      messages.push({ role: "user", content });
      messages.push({ role: "assistant", content: await ask(target, messages) });
    }
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Bot call failed", 502);
  }
  await db()`update runs set results = results || ${JSON.stringify({ [s.id]: messages })}::jsonb where id=${run.id}`;
  return Response.json({ messages });
}

export async function PATCH(req: Request, ctx: Ctx) {
  const run = await owned(ctx);
  if (!run) return fail("Not found", 404);
  const { scenarioId, verdict } = await req.json();
  if (!run.results[scenarioId] || !["pass", "fail"].includes(verdict)) return fail("Invalid verdict", 400);
  await db()`update runs set verdicts = verdicts || ${JSON.stringify({ [scenarioId]: verdict })}::jsonb where id=${run.id}`;
  return Response.json({ ok: true });
}

export async function DELETE(_: Request, ctx: Ctx) {
  const run = await owned(ctx);
  if (!run) return fail("Not found", 404);
  await db()`delete from runs where id=${run.id}`;
  return Response.json({ ok: true });
}
