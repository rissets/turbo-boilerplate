import Link from "next/link";

import { Button } from "@/shared/components/ui/button";

const capabilities = ["Web", "PWA", "Mobile API", "Desktop API", "Admin", "Workers"];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-6 py-10">
      <div className="grid-fade absolute inset-0 opacity-80" />
      <section className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl flex-col justify-center">
        <div className="max-w-3xl">
          <p className="mb-5 w-fit rounded-full border border-border bg-white/70 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur dark:bg-white/5">
            Django + React/Next turbo boilerplate
          </p>
          <h1 className="text-balance text-5xl font-black tracking-tight sm:text-7xl">
            Build once. Ship across web, PWA, mobile, and desktop.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            A production-ready full-stack platform with Django REST Framework, Unfold admin, JWT authentication,
            MinIO storage, Redis, Celery workers, and a feature-based Next.js frontend.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/login">Start with login</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard">View dashboard</Link>
            </Button>
          </div>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {capabilities.map((capability) => (
            <div key={capability} className="rounded-2xl border border-border bg-white/70 p-4 text-sm font-semibold shadow-sm backdrop-blur dark:bg-white/5">
              {capability}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}