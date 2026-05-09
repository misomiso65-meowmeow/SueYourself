export type ExhibitAnswer = {
  id: string;
  question: string;
  answer: string;
};

export type FingerprintDimension = {
  label: string;
  score: number;
  note: string;
};

export type CourtVerdict = {
  verdict: string;
  badgeTone: "proceed" | "pause" | "reject";
  verdictMeaning: string;
  judgeReasoning: string;
  fingerprint: FingerprintDimension[];
  topStrength: string;
  blindSpot: string;
  courtOrder: string[];
  finalQuote: string;
  disclaimer: string;
};

export type TrialArguments = {
  prosecutorOpening: string[];
  defenceResponse: string[];
  prosecutorRebuttal: string[];
  defenceRebuttal: string[];
};

export type VerdictInput = {
  decision: string;
  exhibits: ExhibitAnswer[];
  witnessStatement?: string;
};
