"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CourtroomArgument } from "@/components/CourtroomArgument";
import { CourtShell } from "@/components/CourtShell";
import { WitnessStatement } from "@/components/WitnessStatement";
import { generateTrialArguments } from "@/lib/verdictGenerator";
import type { TrialArguments } from "@/lib/types";

export default function TrialPage() {
  const router = useRouter();
  const [decision, setDecision] = useState("");
  const [argumentsRecord, setArgumentsRecord] = useState<TrialArguments | null>(null);
  const [witnessStatement, setWitnessStatement] = useState("");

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
    setDecision(decisionValue);
    setWitnessStatement(window.localStorage.getItem("sy:witness") ?? "");

    async function loadArguments() {
      const storedTrial = window.localStorage.getItem("sy:trial");
      if (storedTrial) {
        setArgumentsRecord(JSON.parse(storedTrial) as TrialArguments);
        return;
      }

      const trial = await generateTrialArguments(decisionValue);
      window.localStorage.setItem("sy:trial", JSON.stringify(trial));
      setArgumentsRecord(trial);
    }

    void loadArguments();
  }, [router]);

  function saveWitnessStatement(value: string) {
    setWitnessStatement(value);
    window.localStorage.setItem("sy:witness", value);
    window.localStorage.removeItem("sy:verdict");
  }

  function proceedToJudgment() {
    router.push("/judgment");
  }

  return (
    <CourtShell
      eyebrow="Trial"
      title="Both sides are now heard."
      subtitle={decision ? `Case: ${decision}` : undefined}
    >
      <section className="mx-auto max-w-5xl space-y-5 pb-12">
        {!argumentsRecord ? (
          <div className="glass-panel rounded-lg p-6 text-center text-muted">
            The lawyers are arranging their notes. This is rarely a good sign.
          </div>
        ) : (
          <>
            <CourtroomArgument
              role="Prosecutor"
              title="Opening Argument"
              points={argumentsRecord.prosecutorOpening}
              variant="prosecutor"
            />
            <CourtroomArgument
              role="Defence Lawyer"
              title="Response"
              points={argumentsRecord.defenceResponse}
              variant="defence"
            />
            <CourtroomArgument
              role="Prosecutor"
              title="Rebuttal"
              points={argumentsRecord.prosecutorRebuttal}
              variant="prosecutor"
            />
            <CourtroomArgument
              role="Defence Lawyer"
              title="Final Rebuttal"
              points={argumentsRecord.defenceRebuttal}
              variant="defence"
            />
            <WitnessStatement
              initialValue={witnessStatement}
              onSave={saveWitnessStatement}
              onProceed={proceedToJudgment}
            />
          </>
        )}
      </section>
    </CourtShell>
  );
}
