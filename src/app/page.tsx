import Link from "next/link";
import { CourtShell } from "@/components/CourtShell";

const steps = [
  {
    title: "File the Case",
    body: "Enter the decision you are struggling with."
  },
  {
    title: "Attend Pre-Trial Counselling",
    body: "Answer 12 guided questions so the court understands your backstory."
  },
  {
    title: "Watch Both Sides Argue",
    body: "The Prosecutor challenges your decision. The Defence fights for it."
  },
  {
    title: "Receive Judgment",
    body: "The Judge delivers a verdict, blind spot, and court order."
  }
];

export default function Home() {
  return (
    <CourtShell>
      <section className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1fr_0.8fr] lg:py-14">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-brass">
            Sue Yourself
          </p>
          <p className="mb-5 max-w-xl text-base leading-7 text-muted">
            An AI courtroom for the decisions you keep arguing with yourself about.
          </p>
          <h1 className="font-display text-5xl leading-[1.02] text-oath sm:text-6xl lg:text-7xl">
            Put your hardest decision on trial.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Enter the decision. Attend pre-trial counselling. Then watch the Prosecutor and Defence
            Lawyer battle over your motives, risks, excuses, and blind spots before the Judge
            delivers a verdict.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/decision"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-brass px-6 py-3 font-bold text-coal transition hover:bg-[#f4d58d]"
            >
              Sue Myself
            </Link>
            <div className="inline-flex min-h-12 items-center justify-center rounded-md border border-line bg-steel px-6 py-3 text-sm text-muted">
              Example case: Should I quit my job?
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-lg p-5 sm:p-6">
          <div className="border-b border-line pb-4">
            <p className="text-xs uppercase tracking-[0.22em] text-brass">The charge</p>
            <h2 className="mt-2 font-display text-3xl text-oath">
              Your decision has been accused of being reckless.
            </h2>
          </div>
          <div className="mt-5 space-y-4 text-sm leading-6 text-muted">
            <p>Let the Prosecutor expose your excuses.</p>
            <p>Let the Defence argue your case.</p>
            <p>The Judge will not rule until both sides are heard.</p>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-lg border border-line bg-ink p-5">
              <span className="grid h-8 w-8 place-items-center border border-brass/40 text-sm text-brass">
                {index + 1}
              </span>
              <h2 className="mt-4 font-display text-xl text-oath">{step.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>
    </CourtShell>
  );
}
