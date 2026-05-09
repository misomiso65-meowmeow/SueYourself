import Link from "next/link";

export function BrandHeader() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-line pb-4">
      <Link href="/" className="group inline-flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-sm border border-brass/55 bg-brass/10 font-display text-xl text-brass shadow-amber">
          S
        </span>
        <span>
          <span className="block font-display text-xl tracking-[0.04em] text-oath">
            Sue Yourself
          </span>
          <span className="block text-xs uppercase tracking-[0.18em] text-muted">
            Your decision is on trial
          </span>
        </span>
      </Link>
      <div className="hidden rounded-full border border-line bg-steel px-4 py-2 text-xs uppercase tracking-[0.18em] text-muted sm:block">
        Court in session
      </div>
    </header>
  );
}
