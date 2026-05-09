import type { ReactNode } from "react";
import { BrandHeader } from "@/components/BrandHeader";

type CourtShellProps = {
  children: ReactNode;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
};

export function CourtShell({ children, eyebrow, title, subtitle }: CourtShellProps) {
  return (
    <main className="court-bg min-h-screen px-4 py-5 text-oath sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-6xl flex-col">
        <BrandHeader />

        {(title || subtitle || eyebrow) && (
          <section className="mx-auto w-full max-w-3xl py-7 text-center sm:py-10">
            {eyebrow && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-brass">
                {eyebrow}
              </p>
            )}
            {title && (
              <h1 className="font-display text-4xl leading-tight text-oath sm:text-5xl lg:text-6xl">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
                {subtitle}
              </p>
            )}
          </section>
        )}

        <div className="flex-1">{children}</div>
      </div>
    </main>
  );
}
