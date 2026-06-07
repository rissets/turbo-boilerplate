import * as React from "react";

import { cn } from "@/shared/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-3xl border border-border bg-white/80 p-6 shadow-xl shadow-slate-950/5 backdrop-blur dark:bg-white/5", className)} {...props} />;
}