import type { FormEvent } from "react";
import { useEffect, useRef } from "react";
import type { ExhibitAnswer } from "@/lib/types";

type ChatCounsellorProps = {
  answers: ExhibitAnswer[];
  currentQuestion?: {
    id: string;
    label: string;
    question: string;
    placeholder: string;
  };
  currentAnswer: string;
  currentIndex: number;
  total: number;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
  isComplete: boolean;
  onEnterCourtroom: () => void;
};

export function ChatCounsellor({
  answers,
  currentQuestion,
  currentAnswer,
  currentIndex,
  total,
  onAnswerChange,
  onSubmit,
  isComplete,
  onEnterCourtroom
}: ChatCounsellorProps) {
  const transcriptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    transcriptRef.current?.scrollTo({
      top: transcriptRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [answers.length, isComplete]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <div className="glass-panel mx-auto max-w-3xl rounded-lg p-4 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brass">Court Counsellor</p>
          <p className="mt-1 text-sm text-muted">A warm interrogation before the lawyers start shouting.</p>
        </div>
        <span className="rounded-full border border-line bg-steel px-3 py-1 text-xs text-muted">
          {isComplete ? `${total} of ${total}` : `Question ${currentIndex + 1} of ${total}`}
        </span>
      </div>

      <div ref={transcriptRef} className="max-h-[52vh] space-y-4 overflow-y-auto pr-1">
        {answers.map((answer) => (
          <div key={answer.id} className="space-y-3">
            <CounsellorBubble>{answer.question}</CounsellorBubble>
            <UserBubble>{answer.answer}</UserBubble>
          </div>
        ))}

        {isComplete ? (
          <CounsellorBubble>
            Pre-trial counselling is complete. The court is ready to hear arguments.
          </CounsellorBubble>
        ) : currentQuestion ? (
          <CounsellorBubble>
            {currentQuestion.question}
          </CounsellorBubble>
        ) : null}
      </div>

      {isComplete ? (
        <button
          type="button"
          onClick={onEnterCourtroom}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-brass px-5 py-3 font-bold text-coal transition hover:bg-[#f4d58d]"
        >
          Enter the Courtroom
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6">
          <textarea
            value={currentAnswer}
            onChange={(event) => onAnswerChange(event.target.value)}
            placeholder={currentQuestion?.placeholder}
            rows={4}
            className="focus-gold w-full resize-y rounded-md border border-line bg-coal px-4 py-3 text-base leading-7 text-oath"
          />
          <button
            type="submit"
            disabled={!currentAnswer.trim()}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-oath px-5 py-3 font-bold text-coal transition hover:bg-brass disabled:cursor-not-allowed disabled:opacity-45"
          >
            Add to the Record
          </button>
        </form>
      )}
    </div>
  );
}

function CounsellorBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="mr-8 rounded-lg border border-line bg-steel p-4 text-sm leading-7 text-oath">
      <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-brass">Court Counsellor</p>
      {children}
    </div>
  );
}

function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="ml-8 rounded-lg border border-defence/25 bg-defence/10 p-4 text-sm leading-7 text-oath">
      <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-defence">You</p>
      {children}
    </div>
  );
}
