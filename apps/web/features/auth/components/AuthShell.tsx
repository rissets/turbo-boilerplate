import Link from "next/link";

type AuthShellProps = Readonly<{
  title: string;
  description: string;
  children: React.ReactNode;
}>;

export function AuthShell({ children, description, title }: AuthShellProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-10">
      <div className="grid-fade absolute inset-0" />
      <section className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-white/80 shadow-2xl shadow-slate-950/10 backdrop-blur dark:bg-white/5 lg:grid-cols-[1fr_420px]">
        <div className="hidden bg-slate-950 p-10 text-white lg:block">
          <Link className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-300" href="/">
            Turbo
          </Link>
          <div className="mt-24 max-w-sm">
            <h1 className="text-5xl font-black tracking-tight">One auth layer for every client.</h1>
            <p className="mt-6 text-sm leading-7 text-slate-300">
              JWT, social login, SMTP flows, and typed API contracts ready for web, PWA, mobile, and desktop.
            </p>
          </div>
        </div>
        <div className="p-8 sm:p-10">
          <div className="mb-8">
            <h2 className="text-3xl font-black tracking-tight">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          </div>
          {children}
        </div>
      </section>
    </main>
  );
}