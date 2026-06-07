"use client";

import { ShieldCheck, Smartphone, Workflow } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";

import { useLogout } from "../hooks/useAuthActions";

const cards = [
  { title: "JWT Auth", description: "Access/refresh token flow for all clients.", icon: ShieldCheck },
  { title: "Omni-client", description: "API-ready for web, PWA, mobile, desktop.", icon: Smartphone },
  { title: "Workers", description: "Celery worker and beat orchestration included.", icon: Workflow }
];

export function DashboardShell() {
  const logout = useLogout();

  return (
    <main className="min-h-screen bg-background px-6 py-8">
      <section className="mx-auto max-w-6xl">
        <nav className="flex items-center justify-between rounded-3xl border border-border bg-white/80 p-4 shadow-sm backdrop-blur dark:bg-white/5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Turbo</p>
            <h1 className="text-xl font-black">Dashboard</h1>
          </div>
          <Button variant="outline" onClick={() => logout.mutate()}>
            Logout
          </Button>
        </nav>
        <div className="mt-8 rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/20">
          <p className="text-sm font-semibold text-cyan-300">Production blueprint</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-black tracking-tight">Your full-stack platform foundation is ready to extend.</h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <Card key={card.title}>
              <card.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-5 text-lg font-black">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{card.description}</p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}