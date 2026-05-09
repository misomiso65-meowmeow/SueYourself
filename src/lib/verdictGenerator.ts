import { createMockVerdict, createTrialArguments } from "./mockVerdict";
import type { CourtVerdict, TrialArguments, VerdictInput } from "./types";

export async function generateTrialArguments(decision: string): Promise<TrialArguments> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  return createTrialArguments(decision);
}

export async function generateVerdict(input: VerdictInput): Promise<CourtVerdict> {
  // Swap this mock implementation for an AI API call when a key is available.
  await new Promise((resolve) => setTimeout(resolve, 900));
  return createMockVerdict(input);
}
