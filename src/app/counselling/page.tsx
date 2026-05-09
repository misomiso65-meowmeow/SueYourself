"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChatCounsellor } from "@/components/ChatCounsellor";
import { CourtShell } from "@/components/CourtShell";
import { exhibitQuestions } from "@/lib/exhibitQuestions";
import type { ExhibitAnswer } from "@/lib/types";

export default function CounsellingPage() {
  const router = useRouter();
  const [decision, setDecision] = useState("");
  const [answers, setAnswers] = useState<ExhibitAnswer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState("");

  useEffect(() => {
    const storedDecision = window.localStorage.getItem("sy:decision");
    if (!storedDecision) {
      router.replace("/decision");
      return;
    }

    setDecision(storedDecision);
    setAnswers(JSON.parse(window.localStorage.getItem("sy:answers") ?? "[]") as ExhibitAnswer[]);
  }, [router]);

  const currentIndex = answers.length;
  const currentQuestion = exhibitQuestions[currentIndex];
  const isComplete = currentIndex >= exhibitQuestions.length;

  const subtitle = useMemo(() => {
    if (!decision) {
      return undefined;
    }

    return `Before trial, the court needs context on: ${decision}`;
  }, [decision]);

  function submitCurrentAnswer() {
    if (!currentQuestion || !currentAnswer.trim()) {
      return;
    }

    const nextAnswers = [
      ...answers,
      {
        id: currentQuestion.id,
        question: currentQuestion.question,
        answer: currentAnswer.trim()
      }
    ];

    setAnswers(nextAnswers);
    setCurrentAnswer("");
    window.localStorage.setItem("sy:answers", JSON.stringify(nextAnswers));
  }

  function enterCourtroom() {
    window.localStorage.removeItem("sy:trial");
    window.localStorage.removeItem("sy:verdict");
    router.push("/trial");
  }

  return (
    <CourtShell
      eyebrow="Pre-Trial Counselling"
      title="The court needs your backstory."
      subtitle={subtitle}
    >
      <section className="pb-12">
        <ChatCounsellor
          answers={answers}
          currentQuestion={currentQuestion}
          currentAnswer={currentAnswer}
          currentIndex={currentIndex}
          total={exhibitQuestions.length}
          onAnswerChange={setCurrentAnswer}
          onSubmit={submitCurrentAnswer}
          isComplete={isComplete}
          onEnterCourtroom={enterCourtroom}
        />
      </section>
    </CourtShell>
  );
}
