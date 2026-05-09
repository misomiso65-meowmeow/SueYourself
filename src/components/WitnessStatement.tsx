"use client";

import type { FormEvent } from "react";
import { useState } from "react";

type WitnessStatementProps = {
  initialValue?: string;
  onSave: (value: string) => void;
  onProceed: () => void;
};

export function WitnessStatement({ initialValue = "", onSave, onProceed }: WitnessStatementProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [statement, setStatement] = useState(initialValue);
  const [saved, setSaved] = useState(Boolean(initialValue));

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = statement.trim();
    if (!trimmed) {
      return;
    }

    onSave(trimmed);
    setSaved(true);
    setIsOpen(false);
  }

  return (
    <section className="glass-panel rounded-lg p-5 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-brass">Before judgment</p>
      <h2 className="mt-2 font-display text-2xl text-oath">The Judge pauses.</h2>
      <p className="mt-3 text-sm leading-6 text-muted">
        The court allows one more witness statement. What additional detail should the Judge know
        before ruling?
      </p>

      {saved && (
        <div className="mt-4 rounded-md border border-defence/25 bg-defence/10 p-4 text-sm leading-6 text-oath">
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-defence">
            Witness statement added to the record
          </p>
          {statement}
        </div>
      )}

      {isOpen && (
        <form onSubmit={handleSave} className="mt-4">
          <textarea
            value={statement}
            onChange={(event) => setStatement(event.target.value)}
            rows={4}
            className="focus-gold w-full resize-y rounded-md border border-line bg-coal px-4 py-3 text-sm leading-6 text-oath"
            placeholder="One last detail the court should not miss..."
          />
          <button
            type="submit"
            disabled={!statement.trim()}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-oath px-5 py-3 font-bold text-coal transition hover:bg-brass disabled:cursor-not-allowed disabled:opacity-45"
          >
            Add Witness Statement
          </button>
        </form>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-steel px-5 py-3 font-bold text-oath transition hover:border-defence/60"
        >
          Add More Witness Details
        </button>
        <button
          type="button"
          onClick={onProceed}
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-brass px-5 py-3 font-bold text-coal transition hover:bg-[#f4d58d]"
        >
          Proceed to Judgment
        </button>
      </div>
    </section>
  );
}
