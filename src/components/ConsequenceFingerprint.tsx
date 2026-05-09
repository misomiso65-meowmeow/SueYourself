import type { FingerprintDimension } from "@/lib/types";

type ConsequenceFingerprintProps = {
  dimensions: FingerprintDimension[];
};

export function ConsequenceFingerprint({ dimensions }: ConsequenceFingerprintProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {dimensions.map((dimension) => (
        <div key={dimension.label} className="rounded-lg border border-line bg-steel p-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-oath">{dimension.label}</span>
            <span className="font-mono text-sm text-brass">{dimension.score}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-coal">
            <div
              className="h-full rounded-full bg-gradient-to-r from-prosecutor via-brass to-defence"
              style={{ width: `${dimension.score}%` }}
            />
          </div>
          <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted">{dimension.note}</p>
        </div>
      ))}
    </div>
  );
}
