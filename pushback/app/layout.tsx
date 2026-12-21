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
        <body className="mx-auto max-w-3xl p-4">
          <header className="mb-8 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold">Pushback</Link>
            {userId ? <UserButton /> : <SignInButton><Button>Sign in</Button></SignInButton>}
          </header>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
