import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="reveal flex min-h-[70dvh] flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs text-muted">404</p>
      <h1 className="mt-2 font-serif text-5xl leading-none">Nothing here</h1>
      <p className="mt-3 text-sm text-muted">This page doesn&apos;t exist, or it moved.</p>
      <Link
        href="/"
        className="mt-6 flex h-10 items-center gap-2 rounded-md border border-dashed border-line bg-surface px-4 text-sm transition-colors hover:bg-surface-hover"
      >
        <ArrowLeft className="size-4" />
        Back home
      </Link>
    </section>
  );
}
