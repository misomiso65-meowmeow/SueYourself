"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CourtShell } from "@/components/CourtShell";
import { JudgmentPanel } from "@/components/JudgmentPanel";
import { generateVerdict } from "@/lib/verdictGenerator";
import type { CourtVerdict, ExhibitAnswer } from "@/lib/types";

export default function JudgmentPage() {
  const router = useRouter();
  const [decision, setDecision] = useState("");
  const [witnessStatement, setWitnessStatement] = useState("");
  const [verdict, setVerdict] = useState<CourtVerdict | null>(null);

  useEffect(() => {
    const storedDecision = window.localStorage.getItem("sy:decision");
    const storedAnswers = window.localStorage.getItem("sy:answers");

    if (!storedDecision) {
      router.replace("/decision");
      return;
    }

    if (!storedAnswers) {
      router.replace("/counselling");
      return;
    }

    const decisionValue = storedDecision;
    const answersValue = storedAnswers;
    setDecision(decisionValue);
    const storedWitness = window.localStorage.getItem("sy:witness") ?? "";
    setWitnessStatement(storedWitness);

    async function loadVerdict() {
      const storedVerdict = window.localStorage.getItem("sy:verdict");
      if (storedVerdict) {
        setVerdict(JSON.parse(storedVerdict) as CourtVerdict);
        return;
      }

      const finalVerdict = await generateVerdict({
        decision: decisionValue,
        exhibits: JSON.parse(answersValue) as ExhibitAnswer[],
        witnessStatement: storedWitness
      });
      window.localStorage.setItem("sy:verdict", JSON.stringify(finalVerdict));
      setVerdict(finalVerdict);
    }

    void loadVerdict();
  }, [router]);

  function restart() {
    window.localStorage.removeItem("sy:decision");
    window.localStorage.removeItem("sy:answers");
    window.localStorage.removeItem("sy:trial");
    window.localStorage.removeItem("sy:witness");
    window.localStorage.removeItem("sy:verdict");
  }

  return (
    <CourtShell
      eyebrow="Judgment"
      title="All arguments have been heard."
      subtitle="The court is ready to rule."
    >
      {verdict ? (
        <JudgmentPanel
          decision={decision}
          verdict={verdict}
          witnessStatement={witnessStatement}
          onRestart={restart}
        />
      ) : (
        <section className="mx-auto max-w-2xl pb-12">
          <div className="glass-panel rounded-lg p-8 text-center text-muted">
            The Judge is pretending to read the whole record.
          </div>
        </section>
      )}
    </CourtShell>
  );
}
