/** Three outlined cards: Fit, Weight, Care. */
export default function FitNotes({ notes, headingLevel: Heading = 'h3' }) {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-3">
      {notes.map(({ icon: Icon, label, copy }) => (
        <div key={label} className="border-2 border-raw p-5">
          <Icon className="h-7 w-7" strokeWidth={2.2} />
          <Heading className="mt-4 font-heading text-lg uppercase tracking-[0.1em]">{label}</Heading>
          <p className="mt-2 font-body text-sm leading-relaxed text-raw/70">{copy}</p>
        </div>
      ))}
    </div>
  );
}
