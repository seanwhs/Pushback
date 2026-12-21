import "./globals.css";
import Link from "next/link";
import { ClerkProvider, UserButton, SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Button } from "@/components/ui";

export const metadata = { title: "Pushback", description: "Does your chatbot cave under pressure?" };

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { userId } = await auth();
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <header className="sticky top-0 z-10 border-b border-slate-200/70 bg-white/70 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
            <nav className="mx-auto flex max-w-3xl items-center justify-between p-4">
              <Link href="/" className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-xl font-extrabold text-transparent">Pushback</Link>
              <div className="flex items-center gap-4 text-sm">
                <Link href="/chat" className="hover:underline">Chat simulator</Link>
                {userId ? <UserButton /> : <SignInButton><Button>Sign in</Button></SignInButton>}
              </div>
            </nav>
          </header>
          <div className="mx-auto max-w-3xl p-4 pt-8">{children}</div>
        </body>
      </html>
    </ClerkProvider>
  );
}
