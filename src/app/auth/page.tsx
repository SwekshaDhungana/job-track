import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { BRAND_TAGLINE, Brand } from "@/components/Brand";
import { AuthForm } from "@/components/auth/auth-form";
import { getAuthSession } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Authentication",
};

export default async function AuthPage() {
  const session = await getAuthSession();

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center bg-zinc-50 px-6 py-12 dark:bg-zinc-950">
      <div className="flex w-full max-w-md flex-col items-center gap-8">
        <Brand
          tagline={BRAND_TAGLINE}
          className="text-center"
          titleClassName="text-4xl"
          taglineClassName="mx-auto max-w-sm"
        />
        <AuthForm />
      </div>
    </main>
  );
}
