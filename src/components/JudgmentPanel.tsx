import Link from "next/link";
import { ConsequenceFingerprint } from "@/components/ConsequenceFingerprint";
import { VerdictBadge } from "@/components/VerdictBadge";
import type { CourtVerdict } from "@/lib/types";

type JudgmentPanelProps = {
  decision: string;
  verdict: CourtVerdict;
  witnessStatement?: string;
  onRestart: () => void;
};

export function JudgmentPanel({ decision, verdict, witnessStatement, onRestart }: JudgmentPanelProps) {
  return (
    <section className="mx-auto grid max-w-6xl gap-5 pb-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-5">
        <div className="glass-panel rounded-lg p-6">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-brass">Verdict</p>
          <h2 className="mt-3 font-display text-3xl text-oath">All arguments have been heard.</h2>
          <p className="mt-3 text-sm leading-6 text-muted">The court is ready to rule on: {decision}</p>
          <div className="mt-5">
            <VerdictBadge verdict={verdict.verdict} tone={verdict.badgeTone} />
          </div>
          <p className="mt-5 rounded-md border border-brass/25 bg-brass/10 px-4 py-3 text-sm font-semibold leading-6 text-oath">
            {verdict.verdictMeaning}
          </p>
          <blockquote className="mt-6 border-l-2 border-brass pl-5 font-display text-2xl leading-snug text-oath">
            "{verdict.finalQuote}"
          </blockquote>
        </div>

        <section className="glass-panel rounded-lg p-6">
          <h2 className="font-display text-2xl text-oath">Judge Reasoning</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{verdict.judgeReasoning}</p>
        </section>

        {witnessStatement && (
          <section className="rounded-lg border border-defence/25 bg-defence/10 p-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-defence">
              Witness statement considered
            </h3>
            <p className="mt-3 text-sm leading-6 text-oath">{witnessStatement}</p>
          </section>
        )}
      </div>

      <div className="space-y-5">
        <div className="glass-panel rounded-lg p-6">
          <h2 className="font-display text-3xl text-oath">Consequence Fingerprint</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Twelve dimensions from the counselling record, scored by the court.
          </p>
          <div className="mt-5">
            <ConsequenceFingerprint dimensions={verdict.fingerprint} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <JudgmentMiniCard title="Top Strength" body={verdict.topStrength} />
          <JudgmentMiniCard title="Blind Spot" body={verdict.blindSpot} />
        </div>

        <div className="glass-panel rounded-lg p-6">
          <h2 className="font-display text-3xl text-oath">Court Order</h2>
          <ol className="mt-5 grid gap-3">
            {verdict.courtOrder.map((order, index) => (
              <li key={order} className="flex gap-3 rounded-md border border-line bg-steel p-3 text-sm leading-6 text-muted">
                <span className="grid h-7 w-7 shrink-0 place-items-center border border-brass/40 text-xs text-brass">
                  {index + 1}
                </span>
                <span>{order}</span>
              </li>
            ))}
          </ol>
        </div>

        <Link
          href="/decision"
          onClick={onRestart}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-brass px-6 py-3 font-bold text-coal transition hover:bg-[#f4d58d]"
        >
          Sue Myself Again
        </Link>
      </div>
    </section>
  );
}

function JudgmentMiniCard({ title, body }: { title: string; body: string }) {
  return (
    <section className="rounded-lg border border-line bg-steel p-5">
      <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-brass">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{body}</p>
    </section>
  );
}
