"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CourtShell } from "@/components/CourtShell";

const sampleQuestions = [
  "Should I quit my job?",
  "Should I move cities?",
  "Should I start this business?",
  "Should I end this relationship?"
];

export default function DecisionPage() {
  const router = useRouter();
  const [decision, setDecision] = useState("");

  useEffect(() => {
    setDecision(window.localStorage.getItem("sy:decision") ?? "");
  }, []);

  function attendCounselling() {
    const trimmedDecision = decision.trim();
    if (!trimmedDecision) {
      return;
    }

    window.localStorage.setItem("sy:decision", trimmedDecision);
    window.localStorage.removeItem("sy:answers");
    window.localStorage.removeItem("sy:trial");
    window.localStorage.removeItem("sy:witness");
    window.localStorage.removeItem("sy:verdict");
    router.push("/counselling");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    attendCounselling();
  }

  return (
    <CourtShell
      eyebrow="File the case"
      title="What decision are you suing yourself over?"
      subtitle="Frame it as a yes-or-no question. The Prosecutor prefers a clean target."
    >
      <section className="mx-auto max-w-3xl pb-12">
        <form onSubmit={handleSubmit} className="glass-panel rounded-lg p-5 sm:p-7">
          <label className="block">
            <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-brass">
              Decision question
            </span>
            <textarea
              value={decision}
              onChange={(event) => setDecision(event.target.value)}
              placeholder="Should I quit my job?"
              rows={5}
              className="focus-gold w-full resize-y rounded-md border border-line bg-coal px-4 py-4 text-xl leading-8 text-oath"
            />
          </label>

          <div className="mt-5 flex flex-wrap gap-2">
            {sampleQuestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => setDecision(question)}
                className="rounded-full border border-line px-3 py-2 text-xs text-muted transition hover:border-brass/60 hover:text-oath"
              >
                {question}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={!decision.trim()}
            className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-brass px-6 py-3 font-bold text-coal transition hover:bg-[#f4d58d] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Attend Pre-Trial Counselling
          </button>
        </form>
      </section>
    </CourtShell>
  );
}
