type CourtroomArgumentProps = {
  role: "Prosecutor" | "Defence Lawyer";
  title: string;
  points: string[];
  variant: "prosecutor" | "defence";
};

const styles = {
  prosecutor: {
    border: "border-prosecutor/35",
    text: "text-prosecutor",
    dot: "bg-prosecutor"
  },
  defence: {
    border: "border-defence/35",
    text: "text-defence",
    dot: "bg-defence"
  }
};

export function CourtroomArgument({ role, title, points, variant }: CourtroomArgumentProps) {
  const style = styles[variant];

  return (
    <section className={`rounded-lg border ${style.border} bg-ink p-5 shadow-noir sm:p-6`}>
      <p className={`text-xs font-bold uppercase tracking-[0.22em] ${style.text}`}>{role}</p>
      <h2 className="mt-2 font-display text-2xl text-oath sm:text-3xl">{title}</h2>
      <ul className="mt-5 grid gap-3">
        {points.map((point) => (
          <li key={point} className="flex gap-3 rounded-md border border-line bg-steel/80 p-3 text-sm leading-6 text-muted">
            <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${style.dot}`} />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
