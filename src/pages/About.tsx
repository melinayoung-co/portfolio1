import { Camera, Heart, Leaf, Sparkles } from 'lucide-react';
import PageShell from '../components/PageShell';
import SectionHeading from '../components/SectionHeading';
import { useSiteContent } from '../siteContent';

export default function About() {
  const { about } = useSiteContent();

  return (
    <PageShell>
      <section className="page-hero">
        <SectionHeading
          eyebrow="About"
          title={about.title}
          text={about.text}
          centered
        />
      </section>

      <section className="section grid gap-10 pt-0 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="overflow-hidden rounded-lg shadow-lift">
          <img
            src={about.image}
            alt={about.imageAlt}
            className="h-full min-h-[420px] w-full object-cover"
          />
        </div>
        <div className="text-lg leading-8 text-bark/74">
          {about.paragraphs.map((paragraph, index) => (
            <p className={index === 0 ? undefined : 'mt-5'} key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <div className="grid gap-5 md:grid-cols-4">
          {[
            ['Nature-led', Leaf],
            ['Rabbit-centered', Heart],
            ['Photo-ready', Camera],
            ['Memory-rich', Sparkles],
          ].map(([label, Icon]) => (
            <div key={label as string} className="rounded-lg border border-bark/10 bg-white/62 p-6 text-center shadow-soft">
              <Icon className="mx-auto text-rose" size={26} strokeWidth={1.8} />
              <p className="mt-4 font-serif text-2xl font-semibold text-forest">{label as string}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
