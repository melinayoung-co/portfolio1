import { Link } from 'react-router-dom';
import { Camera, CheckCircle2, Heart, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import FeatureCard from '../components/FeatureCard';
import PackageCard from '../components/PackageCard';
import PageShell from '../components/PageShell';
import SectionHeading from '../components/SectionHeading';
import { experiencePackages, howItWorks, introCards } from '../data';
import { useSiteContent } from '../siteContent';

export default function Home() {
  const { home } = useSiteContent();

  return (
    <PageShell>
      <section className="relative isolate overflow-hidden">
        <img
          src={home.heroImage}
          alt={home.heroImageAlt}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/78 via-bark/44 to-cream/12" />
        <div className="mx-auto grid min-h-[660px] max-w-7xl items-center px-5 py-18 lg:min-h-[720px] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-3xl text-cream"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold">
              {home.heroEyebrow}
            </p>
            <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.05] md:text-6xl lg:text-7xl">
              {home.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/86 md:text-xl">
              {home.heroText}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link className="hero-btn-primary" to="/contact">
                Book an Experience
              </Link>
              <Link className="hero-btn-secondary" to="/gallery">
                View the Garden
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow={home.introEyebrow}
          title={home.introTitle}
          text={home.introText}
          centered
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {introCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section className="bg-sage/14">
        <div className="section grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="How it works"
              title="Private, simple, and beautifully paced."
              text="From the first inquiry to the final farewell, each appointment is planned around calm arrivals, respectful animal interactions, and space for genuine family moments."
            />
            <Link className="btn-primary mt-8" to="/experiences">
              Explore Experiences
            </Link>
          </div>
          <div className="grid gap-5">
            {howItWorks.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: index * 0.08, duration: 0.45 }}
                  className="rounded-lg border border-bark/10 bg-cream/82 p-6 shadow-soft"
                >
                  <div className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/22 text-bark">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-forest">{step.title}</h3>
                      <p className="mt-2 leading-7 text-bark/72">{step.text}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Featured pricing"
          title="Experiences for tender, memorable days."
          text="Choose a simple rabbit visit, a garden portrait session, a seasonal moment, or a one-child portrait experience."
          centered
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {experiencePackages.map((item) => (
            <PackageCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="bg-forest text-cream">
        <div className="section grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow text-gold">Rabbit care and safety</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Calm rabbits, thoughtful boundaries, happy families.
            </h2>
            <p className="mt-5 text-lg leading-8 text-cream/78">
              Every visit is designed around the well-being of the rabbits and the comfort of children. Families are
              guided with kindness so the experience feels peaceful, never rushed or chaotic.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['Private appointments only', Leaf],
              ['Gentle handling guidance', Heart],
              ['Clean garden spaces', Sparkles],
              ['Rabbit-first pace', ShieldCheck],
              ['Photo-friendly settings', Camera],
              ['Clear guest expectations', CheckCircle2],
            ].map(([label, Icon]) => (
              <div key={label as string} className="flex items-center gap-3 rounded-lg border border-cream/14 p-4">
                <Icon className="text-gold" size={20} strokeWidth={1.8} />
                <span className="font-medium text-cream/86">{label as string}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="overflow-hidden rounded-lg bg-rose/16 p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="eyebrow">By appointment</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold text-forest md:text-5xl">
                Ready to plan a visit to La Center Hillside?
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-bark/72">
                Send a booking inquiry with your preferred date, guest count, and the kind of experience you are
                dreaming about.
              </p>
            </div>
            <Link className="btn-primary w-full justify-center sm:w-auto" to="/contact">
              Start an Inquiry
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
