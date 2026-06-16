import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

type PackageCardProps = {
  title: string;
  price: string;
  description: string;
  icon: LucideIcon;
  duration?: string;
};

export default function PackageCard({ title, price, description, icon: Icon, duration }: PackageCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-lg border border-bark/10 bg-white/62 p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-rose/35 hover:shadow-lift">
      <div className="flex items-start justify-between gap-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sage/18 text-forest transition group-hover:bg-rose/15 group-hover:text-rose">
          <Icon size={22} strokeWidth={1.8} />
        </div>
        <p className="rounded-full bg-gold/18 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-bark/70">
          {price}
        </p>
      </div>
      <h3 className="mt-6 font-serif text-2xl font-semibold leading-tight text-forest">{title}</h3>
      {duration && <p className="mt-2 text-sm font-semibold uppercase tracking-[0.15em] text-rose">{duration}</p>}
      <p className="mt-4 flex-1 leading-7 text-bark/72">{description}</p>
      <Link className="mt-6 inline-flex text-sm font-semibold text-forest transition hover:text-rose" to="/contact">
        Inquire about this experience
      </Link>
    </article>
  );
}
