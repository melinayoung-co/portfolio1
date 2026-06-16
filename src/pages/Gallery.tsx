import PageShell from '../components/PageShell';
import SectionHeading from '../components/SectionHeading';
import { useSiteContent } from '../siteContent';

export default function Gallery() {
  const { gallery } = useSiteContent();

  return (
    <PageShell>
      <section className="page-hero">
        <SectionHeading
          eyebrow="Gallery"
          title={gallery.title}
          text={gallery.text}
          centered
        />
      </section>
      <section className="section pt-0">
        <div className="grid auto-rows-[240px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.images.map((image, index) => (
            <figure
              key={image.src}
              className={`group overflow-hidden rounded-lg bg-sage/20 shadow-soft ${
                index === 0 || index === 5 ? 'sm:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
