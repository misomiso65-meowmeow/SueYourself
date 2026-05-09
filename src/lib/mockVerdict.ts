import type { CourtVerdict, TrialArguments, VerdictInput } from "./types";

const dimensions = [
  "Clarity",
  "Reversibility",
  "Risk Load",
  "Values Fit",
  "Timing",
  "Evidence",
  "Opportunity",
  "Emotional Signal",
  "People Impact",
  "Cost of Delay",
  "Resilience",
  "Regret Risk"
];

function scoreFor(index: number, decision: string) {
  const seed = decision.length + index * 11;
  return 46 + (seed % 43);
}

export function createTrialArguments(decision: string): TrialArguments {
  return {
    prosecutorOpening: [
      `The user may be dressing up "${decision}" as courage when it might simply be impatience in a nicer suit.`,
      "The risks, costs, and support system have not been fully proven to this court.",
      "A dramatic change will not automatically solve an old pattern if the pattern travels with the user."
    ],
    defenceResponse: [
      "The desire for change may reflect growth, not avoidance.",
      "The current situation may be limiting the user's future more than the user wants to admit.",
      "A carefully planned version of this decision could create opportunity, independence, and momentum."
    ],
    prosecutorRebuttal: [
      "The Defence keeps saying 'planned,' but the court has seen gaps in timing, money, and recovery strategy.",
      "The user may be overvaluing novelty and undervaluing the boring stability that makes freedom possible.",
      "If the decision is wise, it should survive a stricter plan and a few inconvenient questions."
    ],
    defenceRebuttal: [
      "The Prosecutor is right to demand guardrails, but fear should not get a lifetime appointment as judge.",
      "The user does not need perfect certainty. They need evidence, boundaries, and a reversible first move.",
      "This court should not punish a decision simply because it asks the user to become braver."
    ]
  };
}

export function createMockVerdict({ decision, exhibits, witnessStatement }: VerdictInput): CourtVerdict {
  const answeredCount = exhibits.filter((item) => item.answer.trim().length > 0).length;
  const confidence = Math.min(92, 58 + answeredCount * 3 + (witnessStatement ? 4 : 0));
  const verdict = confidence > 82 ? "Approved with Conditions" : "Delay for Further Evidence";
  const isProceed = confidence > 82;

  return {
    verdict,
    badgeTone: isProceed ? "proceed" : "pause",
    verdictMeaning: isProceed
      ? "The court recommends moving forward, but only with clear safeguards, a review date, and a backup plan."
      : "The court is not rejecting the decision. It is ordering a short evidence-gathering period before you commit.",
    judgeReasoning:
      `The court finds that "${decision}" should not be treated as a fantasy or a felony. The Prosecutor exposed real planning gaps; the Defence proved the desire underneath is not frivolous. ${witnessStatement ? "The added witness statement has been admitted and slightly strengthens the case for a careful next step. " : ""}The ruling is therefore not blind permission. It is conditional permission to proceed only after the user turns impulse into a plan.`,
    fingerprint: dimensions.map((label, index) => ({
      label,
      score: scoreFor(index, decision),
      note:
        index % 3 === 0
          ? "Strong signal"
          : index % 3 === 1
            ? "Needs guardrails"
            : "Watch closely"
    })),
    topStrength:
      "You have enough self-awareness to separate the visible question from the deeper consequence underneath it.",
    blindSpot:
      "You may be hoping the decision itself will create clarity, when clarity may require a smaller test before the full leap.",
    courtOrder: [
      "Define the smallest reversible version of the decision within 48 hours.",
      "List three conditions that would make the decision safer, then satisfy at least two.",
      "Ask one trusted person to challenge your assumptions, not simply applaud your preferred outcome.",
      "Schedule a final review date. The court is allergic to endless internal debate."
    ],
    finalQuote:
      "The court does not require certainty. It requires a plan sturdy enough to survive cross-examination.",
    disclaimer:
      "This verdict is reflective guidance for decision-making, not legal, financial, medical, or professional advice."
  };
}
