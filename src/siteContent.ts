import { useEffect, useState } from 'react';
import { galleryImages } from './data';

export type EditableImage = {
  src: string;
  alt: string;
};

export type SiteContent = {
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroText: string;
    heroImage: string;
    heroImageAlt: string;
    introEyebrow: string;
    introTitle: string;
    introText: string;
  };
  gallery: {
    title: string;
    text: string;
    images: EditableImage[];
  };
  about: {
    title: string;
    text: string;
    image: string;
    imageAlt: string;
    paragraphs: string[];
  };
};

export const defaultSiteContent: SiteContent = {
  home: {
    heroEyebrow: 'Private rabbit garden experiences',
    heroTitle: 'The Rabbit Garden at La Center Hillside',
    heroText:
      'A private hillside backyard garden in Southwest Washington where families slow down, meet gentle rabbits, and make storybook memories close to home.',
    heroImage: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1800&q=85',
    heroImageAlt: 'Private backyard garden path',
    introEyebrow: 'La Center Hillside',
    introTitle: 'A gentle backyard garden for unhurried wonder.',
    introText:
      'Young Hare Collective blends a large, thoughtfully tended backyard garden, the warmth of portrait photography, and a soft storybook feeling. Visits are private, intentional, and designed for children who need room to notice small things.',
  },
  gallery: {
    title: 'Garden textures, gentle rabbits, and soft family moments.',
    text: 'A visual moodboard for La Center Hillside: soft backyard light, garden corners, warm portraits, and the tender details that make a visit feel like a keepsake.',
    images: galleryImages,
  },
  about: {
    title: 'A place for children to slow down and notice.',
    text: 'Young Hare Collective was created for families who want more than a quick outing. It is a private garden experience built around animals, nature, photography, and meaningful memory-making.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Warm backyard garden path',
    paragraphs: [
      'At La Center Hillside, children are invited into a slower rhythm. They can listen to leaves moving overhead, watch a rabbit choose its path, feel the hush that comes when everyone lowers their voice, and discover how much wonder lives in a gentle moment.',
      'The Rabbit Garden at La Center Hillside brings together a love of rabbits, natural spaces, and photographs that feel warm and true. Sessions are shaped for families who want their children to remember more than a pose. They remember the softness of fur, the smell of the garden, the way the light looked, and the feeling of being fully present together.',
      "Every appointment is private by design. That privacy helps children settle in, gives rabbits the respectful pace they deserve, and creates room for photographs that feel like a small chapter from your family's own storybook.",
    ],
  },
};

function mergeContent(content: Partial<SiteContent>): SiteContent {
  return {
    home: { ...defaultSiteContent.home, ...content.home },
    gallery: {
      ...defaultSiteContent.gallery,
      ...content.gallery,
      images: content.gallery?.images?.length ? content.gallery.images : defaultSiteContent.gallery.images,
    },
    about: {
      ...defaultSiteContent.about,
      ...content.about,
      paragraphs: content.about?.paragraphs?.length ? content.about.paragraphs : defaultSiteContent.about.paragraphs,
    },
  };
}

export function useSiteContent() {
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);

  useEffect(() => {
    let active = true;

    fetch('/content/site.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Editable content file could not be loaded.');
        }

        return response.json() as Promise<Partial<SiteContent>>;
      })
      .then((siteContent) => {
        if (active) {
          setContent(mergeContent(siteContent));
        }
      })
      .catch(() => {
        if (active) {
          setContent(defaultSiteContent);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return content;
}
