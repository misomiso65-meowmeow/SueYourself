import type { CourtVerdict } from "@/lib/types";

type VerdictBadgeProps = {
  verdict: CourtVerdict["verdict"];
  tone: CourtVerdict["badgeTone"];
};

const toneStyles = {
  proceed: "border-brass/55 bg-brass/12 text-[#f4d58d]",
  pause: "border-defence/45 bg-defence/12 text-defence",
  reject: "border-prosecutor/45 bg-prosecutor/12 text-prosecutor"
};

export function VerdictBadge({ verdict, tone }: VerdictBadgeProps) {
  return (
    <div className={`inline-flex rounded-full border px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] ${toneStyles[tone]}`}>
      {verdict}
    </div>
  );
}
