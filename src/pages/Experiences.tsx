import PackageCard from '../components/PackageCard';
import PageShell from '../components/PageShell';
import SectionHeading from '../components/SectionHeading';
import { experiencePackages } from '../data';

export default function Experiences() {
  return (
    <PageShell>
      <section className="page-hero">
        <SectionHeading
          eyebrow="Experiences"
          title="Private rabbit garden visits and portrait sessions."
          text="Every experience at The Rabbit Garden at La Center Hillside is paced for calm connection, backyard garden beauty, and memories that feel personal to your family."
          centered
        />
      </section>
      <section className="section pt-0">
        <div className="grid gap-5 md:grid-cols-2">
          {experiencePackages.map((item) => (
            <PackageCard key={item.title} {...item} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
