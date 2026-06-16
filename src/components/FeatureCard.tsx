import type { LucideIcon } from 'lucide-react';

type FeatureCardProps = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export default function FeatureCard({ title, text, icon: Icon }: FeatureCardProps) {
  return (
    <article className="rounded-lg border border-bark/10 bg-white/58 p-6 shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose/14 text-rose">
        <Icon size={22} strokeWidth={1.8} />
      </div>
      <h3 className="mt-5 font-serif text-2xl font-semibold text-forest">{title}</h3>
      <p className="mt-3 leading-7 text-bark/72">{text}</p>
    </article>
  );
}
