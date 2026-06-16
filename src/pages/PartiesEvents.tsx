import PackageCard from '../components/PackageCard';
import PageShell from '../components/PageShell';
import SectionHeading from '../components/SectionHeading';
import { eventPackages } from '../data';

export default function PartiesEvents() {
  return (
    <PageShell>
      <section className="page-hero">
        <SectionHeading
          eyebrow="Parties & Events"
          title="Small gatherings in a backyard garden setting."
          text="La Center Hillside welcomes intimate celebrations, homeschool groups, and thoughtfully planned mobile visits for families and communities who value gentle animal connection."
          centered
        />
      </section>
      <section className="section pt-0">
        <div className="grid gap-5 md:grid-cols-2">
          {eventPackages.map((item) => (
            <PackageCard key={item.title} {...item} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
