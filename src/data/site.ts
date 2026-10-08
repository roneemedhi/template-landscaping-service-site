export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  name: string;
  location: string;
  category: string;
  year: string;
  image: string;
  blurb: string;
  span: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface Region {
  name: string;
  x: number;
  y: number;
}

export const SERVICES: Service[] = [
  {
    title: 'Garden Design',
    description:
      'Master plans that read like architecture — layering structure, seasonal color, and movement into a single composed vision.',
    icon: 'Leaf',
  },
  {
    title: 'Hardscaping & Patios',
    description:
      'Stone, timber, and precision-built surfaces. Terraces, walkways, and retaining walls engineered to last generations.',
    icon: 'Layers',
  },
  {
    title: 'Planting & Softscape',
    description:
      'Palette-driven planting schemes with native and climate-adapted species, installed at spec and guaranteed to establish.',
    icon: 'Sprout',
  },
  {
    title: 'Outdoor Lighting',
    description:
      'Low-voltage architectural lighting that extends your garden into the evening — subtle, warm, and never overdone.',
    icon: 'Lamp',
  },
  {
    title: 'Water Features',
    description:
      'Reflecting pools, naturalistic streams, and sculptural fountains designed as the quiet centerpiece of the garden.',
    icon: 'Droplets',
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'The Maple Court Garden',
    location: 'Rivermont Estate',
    category: 'Full Garden Design',
    year: '2024',
    image:
      'https://images.pexels.com/photos/17299577/pexels-photo-17299577.jpeg?auto=compress&cs=tinysrgb&w=1600',
    blurb:
      'A formal estate garden reimagined around a century-old maple — clipped hedges, a gravel parterre, and quiet stone seating.',
    span: 'md:col-span-4 md:row-span-2',
  },
  {
    name: 'Cedar Ridge Terrace',
    location: 'Hillcrest',
    category: 'Hardscaping',
    year: '2024',
    image:
      'https://images.pexels.com/photos/13871296/pexels-photo-13871296.jpeg?auto=compress&cs=tinysrgb&w=1200',
    blurb:
      'A multi-level bluestone terrace with a built-in fire feature, framed by cedar screens and dusk-tolerant grasses.',
    span: 'md:col-span-2',
  },
  {
    name: 'Fern Hollow Water Garden',
    location: 'Millbrook',
    category: 'Water Features',
    year: '2023',
    image:
      'https://images.pexels.com/photos/18288723/pexels-photo-18288723.jpeg?auto=compress&cs=tinysrgb&w=1200',
    blurb:
      'A naturalistic pond and recirculating stream tucked into a shaded hollow, planted with ferns, iris, and moss-covered stone.',
    span: 'md:col-span-2',
  },
  {
    name: 'The Orchard Walk',
    location: 'Bramble Lane',
    category: 'Garden Design',
    year: '2023',
    image:
      'https://images.pexels.com/photos/35995121/pexels-photo-35995121.jpeg?auto=compress&cs=tinysrgb&w=1200',
    blurb:
      'A vaulted green tunnel connecting kitchen garden to orchard — steel arches, climbing roses, and a crushed-shell path.',
    span: 'md:col-span-3',
  },
  {
    name: 'Nightfall Court',
    location: 'Overlook',
    category: 'Outdoor Lighting',
    year: '2023',
    image:
      'https://images.pexels.com/photos/31737859/pexels-photo-31737859.jpeg?auto=compress&cs=tinysrgb&w=1200',
    blurb:
      'A layered lighting scheme for a modern hillside home — grazing light on stone, path markers, and a moonlit canopy.',
    span: 'md:col-span-3',
  },
  {
    name: 'Stonebrook Courtyard',
    location: 'Old Town',
    category: 'Hardscaping',
    year: '2022',
    image:
      'https://images.pexels.com/photos/11866592/pexels-photo-11866592.jpeg?auto=compress&cs=tinysrgb&w=1200',
    blurb:
      'An intimate ivy-clad courtyard rebuilt on a reclaimed stone base, with a Roman-style bench and a still reflecting basin.',
    span: 'md:col-span-6',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Consult',
    description:
      'We walk your property together, listen to how you live outdoors, and identify what the land is asking for.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Concept plans, planting palettes, and material selections — refined with you until the vision feels inevitable.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Our in-house crew executes with millimetric care, from excavation and drainage to the final stone set.',
  },
  {
    number: '04',
    title: 'Grow',
    description:
      'A season of fine-tuning and care visits while your landscape settles in — because gardens are never finished, only tended.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Rootline treated our backyard like a piece of architecture. A year on, the garden has grown into the design — and beyond what we imagined.',
    author: 'Margaret & Tom Whitfield',
    role: 'The Maple Court Garden',
  },
  {
    quote:
      'The crew showed up every day for four months and left the site cleaner than they found it. The terrace is now the heart of our home.',
    author: 'Daniel Okafor',
    role: 'Cedar Ridge Terrace',
  },
  {
    quote:
      'They listened more than they talked — and then delivered a garden that feels like it was always meant to be there.',
    author: 'Priya Raman',
    role: 'Fern Hollow Water Garden',
  },
  {
    quote:
      'Every stone, every light, every plant considered. Our neighbors keep asking who designed it. We keep recommending Rootline.',
    author: 'James & Elena Cortez',
    role: 'Nightfall Court',
  },
];

export const REGIONS: Region[] = [
  { name: 'Rivermont', x: 32, y: 24 },
  { name: 'Hillcrest', x: 55, y: 16 },
  { name: 'Millbrook', x: 70, y: 32 },
  { name: 'Old Town', x: 44, y: 46 },
  { name: 'Bramble Lane', x: 24, y: 58 },
  { name: 'Overlook', x: 62, y: 60 },
  { name: 'Cedar Flats', x: 40, y: 74 },
  { name: 'The Vale', x: 72, y: 78 },
];

export const PROJECT_TYPES = [
  'Garden Design',
  'Hardscaping & Patios',
  'Planting & Softscape',
  'Outdoor Lighting',
  'Water Features',
  'Full Property — Design & Build',
  'Something else',
];

export const BUDGET_RANGES = [
  'Under $25,000',
  '$25,000 – $75,000',
  '$75,000 – $150,000',
  '$150,000 – $300,000',
  '$300,000+',
  'Not sure yet',
];

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Service Area', href: '#service-area' },
  { label: 'Contact', href: '#contact' },
];
