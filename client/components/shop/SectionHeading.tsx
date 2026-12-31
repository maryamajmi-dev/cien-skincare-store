export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="space-y-[5px]">
      <p>{eyebrow}</p>
      <h2 className="font-display text-3xl">{title}</h2>
    </div>
  );
}
