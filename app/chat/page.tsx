import ChatSim from "@/components/chat-sim";

export const metadata = { title: "Chat simulator · Pushback" };

export default function ChatPage() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">Chat simulator</h1>
      <p className="opacity-80">See what &ldquo;caving&rdquo; looks like. No sign-in, no model, no API key.</p>
      <ChatSim />
      <p className="text-xs opacity-40">Simulator build v4</p>
    </main>
  );
}
