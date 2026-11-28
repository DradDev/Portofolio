import { Link } from "@/i18n/navigation";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Page not found.</h1>
      <Link
        href="/"
        className="mt-8 border border-border bg-surface px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-border-strong"
      >
        Back to Home
      </Link>
    </main>
  );
}
