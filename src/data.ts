import type { LucideIcon } from 'lucide-react';
import {
  Camera,
  CakeSlice,
  CalendarHeart,
  Flower2,
  HeartHandshake,
  Home,
  Leaf,
  MapPin,
  Sparkles,
  Sprout,
  Users,
} from 'lucide-react';

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'Parties & Events', to: '/parties-events' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export type Feature = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export const introCards: Feature[] = [
  {
    title: 'Private garden visits',
    text: 'Slow, gentle appointments in a private backyard rabbit garden designed for presence, wonder, and unhurried connection.',
    icon: Leaf,
  },
  {
    title: 'Story-rich portraits',
    text: 'Warm family photography with natural light, garden textures, soft details, and moments that feel genuinely lived in.',
    icon: Camera,
  },
  {
    title: 'Rabbit-centered care',
    text: 'Every experience is shaped around calm handling, respectful boundaries, and the comfort of the rabbits first.',
    icon: HeartHandshake,
  },
];

export const experiencePackages = [
  {
    title: 'Storybook Rabbit Visit',
    duration: '45 minutes',
    price: 'Starting at $75',
    description:
      'A private, guided garden visit for families who want a magical introduction to the rabbits of La Center Hillside.',
    icon: Sparkles,
  },
  {
    title: 'Rabbit Garden Photography Session',
    duration: '60 minutes',
    price: 'Starting at $175',
    description:
      'A relaxed portrait session woven through the garden with rabbit moments, family connection, and artful keepsakes.',
    icon: Camera,
  },
  {
    title: 'Seasonal Mini Sessions',
    duration: '20 minutes',
    price: 'Starting at $125',
    description:
      'Limited-date portrait sessions inspired by blooms, golden light, autumn textures, and quiet seasonal magic.',
    icon: CalendarHeart,
  },
  {
    title: 'Bunny Bestie Portraits',
    duration: '30 minutes',
    price: 'Starting at $95',
    description:
      'A sweet portrait experience for one child or a small sibling set with their favorite gentle garden companion.',
    icon: Flower2,
  },
];

export const eventPackages = [
  {
    title: 'Rabbit Birthday Parties',
    price: 'Starting at $295',
    description:
      'A polished, intimate celebration with backyard garden time, rabbit introductions, photo moments, and a soft storybook feel.',
    icon: CakeSlice,
  },
  {
    title: 'Homeschool Experiences',
    price: 'Custom group pricing',
    description:
      'Gentle educational visits exploring rabbit care, animal respect, garden rhythms, observation, and nature journaling.',
    icon: Sprout,
  },
  {
    title: 'Small Group Visits',
    price: 'Custom group pricing',
    description:
      'Private appointments for scout troops, close friend groups, cousins, or families gathering for something memorable.',
    icon: Users,
  },
  {
    title: 'Mobile Rabbit Visits',
    price: 'By inquiry',
    description:
      'A calm, carefully planned rabbit visit brought to select homes, schools, and small venues in Southwest Washington.',
    icon: MapPin,
  },
];

export const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80',
    alt: 'Backyard garden beds in soft light',
  },
  {
    src: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=900&q=80',
    alt: 'Gentle rabbit portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=900&q=80',
    alt: 'Child standing in golden outdoor light',
  },
  {
    src: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=80',
    alt: 'Cozy backyard table with garden greenery',
  },
  {
    src: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=900&q=80',
    alt: 'Close portrait of a rabbit',
  },
  {
    src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80',
    alt: 'Family-scale garden path and planting beds',
  },
  {
    src: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=900&q=80',
    alt: 'Sunlight through garden trees',
  },
  {
    src: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
    alt: 'Spring flowers in a garden',
  },
];

export const howItWorks: Feature[] = [
  {
    title: 'Choose your moment',
    text: 'Pick a garden visit, portrait session, mini session, or group celebration that fits your child and family rhythm.',
    icon: CalendarHeart,
  },
  {
    title: 'Arrive by appointment',
    text: 'La Center Hillside is private and peaceful, so every visit is scheduled with space to settle in before meeting the rabbits.',
    icon: Home,
  },
  {
    title: 'Leave with a keepsake',
    text: 'Whether you book photos or simply come for the garden, the experience is crafted to become a meaningful memory.',
    icon: Sparkles,
  },
];
