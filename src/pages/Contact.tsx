import { useState } from 'react';
import type { FormEvent } from 'react';
import { Send, Sparkles } from 'lucide-react';
import PageShell from '../components/PageShell';
import SectionHeading from '../components/SectionHeading';

const experienceTypes = [
  'Storybook Rabbit Visit',
  'Rabbit Garden Photography Session',
  'Seasonal Mini Sessions',
  'Bunny Bestie Portraits',
  'Rabbit Birthday Parties',
  'Homeschool Experiences',
  'Small Group Visits',
  'Mobile Rabbit Visits',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <PageShell>
      <section className="page-hero">
        <SectionHeading
          eyebrow="Contact"
          title="Begin your La Center Hillside inquiry."
          text="Share a few details about your family, your preferred date, and the experience you have in mind. This form is a static front-end inquiry and will show a confirmation after sending."
          centered
        />
      </section>

      <section className="section grid gap-8 pt-0 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="rounded-lg bg-forest p-7 text-cream shadow-lift">
          <Sparkles className="text-gold" size={30} strokeWidth={1.8} />
          <h2 className="mt-5 font-serif text-3xl font-semibold">Private visits by appointment only.</h2>
          <p className="mt-4 leading-7 text-cream/78">
            Young Hare Collective welcomes families to The Rabbit Garden at La Center Hillside in Southwest Washington for
            quiet, intentional experiences with rabbits, garden beauty, and heartfelt photography.
          </p>
          <div className="mt-8 border-t border-cream/14 pt-6 text-sm uppercase tracking-[0.17em] text-gold">
            Southwest Washington
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="rounded-lg border border-bark/10 bg-white/66 p-6 shadow-soft md:p-8">
          {submitted && (
            <div className="mb-6 rounded-lg border border-sage/40 bg-sage/18 p-4 text-forest">
              Thank you. Your inquiry has been received in spirit, and Young Hare Collective would follow up warmly with
              next steps.
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <label htmlFor="name">
              <span>Name</span>
              <input id="name" name="name" required type="text" />
            </label>
            <label htmlFor="email">
              <span>Email</span>
              <input id="email" name="email" required type="email" />
            </label>
            <label htmlFor="phone">
              <span>Phone</span>
              <input id="phone" name="phone" type="tel" />
            </label>
            <label htmlFor="experience">
              <span>Experience type</span>
              <select id="experience" name="experience" required defaultValue="" aria-label="Experience type">
                <option value="" disabled>
                  Select an experience
                </option>
                {experienceTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <label htmlFor="date">
              <span>Preferred date</span>
              <input id="date" name="date" type="date" />
            </label>
            <label htmlFor="guests">
              <span>Number of guests</span>
              <input id="guests" name="guests" min="1" type="number" />
            </label>
            <label className="md:col-span-2" htmlFor="ages">
              <span>Children's ages</span>
              <input id="ages" name="ages" type="text" placeholder="Example: 4, 7, and 10" />
            </label>
            <label className="md:col-span-2" htmlFor="message">
              <span>Message</span>
              <textarea id="message" name="message" rows={6} placeholder="Tell us what kind of visit you are imagining." />
            </label>
          </div>

          <button className="btn-primary mt-7" type="submit">
            <Send size={18} />
            Send Inquiry
          </button>
        </form>
      </section>
    </PageShell>
  );
}
