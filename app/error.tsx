"use client";
import { Button, Card } from "@/components/ui";

// Shows the real error instead of the generic "This page couldn't load".
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Card className="space-y-3">
      <h1 className="text-lg font-bold">Something went wrong</h1>
      <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs dark:bg-slate-800">{error.message}{error.digest ? `\ndigest: ${error.digest}` : ""}</pre>
      <Button onClick={reset}>Try again</Button>
    </Card>
  );
}
