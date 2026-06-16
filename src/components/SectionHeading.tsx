type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  centered?: boolean;
};

export default function SectionHeading({ eyebrow, title, text, centered = false }: SectionHeadingProps) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-forest md:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-8 text-bark/72">{text}</p>}
    </div>
  );
}
