import { Property, Service, Testimonial } from './types';
import { Home, Key, TrendingUp, Search, Shield, Globe, Award, Sparkles } from 'lucide-react';

export const APP_NAME = "Luminara";

// Updated Data with Gemini Images
export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Ethereal Sky Villa',
    price: '$14,500,000',
    location: 'Beverly Hills, CA',
    beds: 6,
    baths: 8,
    sqft: 8500,
    image: '/properties/Gemini_Generated_Image_1kihsc1kihsc1kih.webp',
    type: 'Sale',
    featured: true,
  },
  {
    id: '2',
    title: 'The Glass Sanctum',
    price: '$8,800,000',
    location: 'Austin, TX',
    beds: 5,
    baths: 6,
    sqft: 6200,
    image: '/properties/Gemini_Generated_Image_228f48228f48228f.webp',
    type: 'Sale',
    featured: true,
  },
  {
    id: '3',
    title: 'Nebula Penthouse',
    price: '$22,000/mo',
    location: 'New York, NY',
    beds: 3,
    baths: 3.5,
    sqft: 3800,
    image: '/properties/Gemini_Generated_Image_6wen8z6wen8z6wen.webp',
    type: 'Rent',
    featured: true,
  },
  {
    id: '4',
    title: 'Azure Coast Mansion',
    price: '$12,200,000',
    location: 'Malibu, CA',
    beds: 6,
    baths: 7,
    sqft: 7100,
    image: '/properties/Gemini_Generated_Image_9mkvxy9mkvxy9mkv.webp',
    type: 'Sale',
    featured: true,
  },
  {
    id: '5',
    title: 'Zenith Forest Retreat',
    price: '$5,900,000',
    location: 'Portland, OR',
    beds: 4,
    baths: 5,
    sqft: 4800,
    image: '/properties/Gemini_Generated_Image_b76y0eb76y0eb76y.webp',
    type: 'Sale',
    featured: true,
  },
  {
    id: '6',
    title: 'Mirage Desert Oasis',
    price: '$7,100,000',
    location: 'Palm Springs, CA',
    beds: 5,
    baths: 6,
    sqft: 6500,
    image: '/properties/Gemini_Generated_Image_c2x51rc2x51rc2x5.webp',
    type: 'Sale',
    featured: true,
  },
  {
    id: '7',
    title: 'Oceanic Horizon',
    price: '$9,500,000',
    location: 'Miami, FL',
    beds: 5,
    baths: 6,
    sqft: 5500,
    image: '/properties/Gemini_Generated_Image_jj9ws4jj9ws4jj9w.webp',
    type: 'Sale',
  },
  {
    id: '8',
    title: 'Alpine Summit Lodge',
    price: '$11,200,000',
    location: 'Aspen, CO',
    beds: 7,
    baths: 8,
    sqft: 9200,
    image: '/properties/Gemini_Generated_Image_ktyv4pktyv4pktyv.webp',
    type: 'Sale',
  },
  {
    id: '9',
    title: 'Urban Glass Loft',
    price: '$4,200,000',
    location: 'Chicago, IL',
    beds: 3,
    baths: 3,
    sqft: 2900,
    image: '/properties/Gemini_Generated_Image_mcg6mrmcg6mrmcg6.webp',
    type: 'Sale',
  },
  {
    id: '10',
    title: 'Modernist Dune',
    price: '$6,800,000',
    location: 'Scottsdale, AZ',
    beds: 4,
    baths: 5,
    sqft: 5100,
    image: '/properties/Gemini_Generated_Image_pv0vyopv0vyopv0v.webp',
    type: 'Sale',
  },
  {
    id: '11',
    title: 'Celestial View',
    price: '$15,000/mo',
    location: 'San Francisco, CA',
    beds: 2,
    baths: 2,
    sqft: 1800,
    image: '/properties/Gemini_Generated_Image_s1tzp4s1tzp4s1tz.webp',
    type: 'Rent',
  },
  {
    id: '12',
    title: 'Nordic Light Villa',
    price: '$3,900,000',
    location: 'Seattle, WA',
    beds: 4,
    baths: 3,
    sqft: 3400,
    image: '/properties/Gemini_Generated_Image_ualuknualuknualu.webp',
    type: 'Sale',
  },
  {
    id: '13',
    title: 'Tropical Haven',
    price: '$18,500,000',
    location: 'Honolulu, HI',
    beds: 8,
    baths: 9,
    sqft: 10500,
    image: '/properties/Gemini_Generated_Image_v7624yv7624yv762.webp',
    type: 'Sale',
  }
];

export const SERVICES: Service[] = [
  {
    id: 'buy',
    title: 'Buy a Home',
    description: 'Discover your dream residence with our immersive 3D tours and exclusive listings.',
    icon: 'Home'
  },
  {
    id: 'sell',
    title: 'Sell a Property',
    description: 'Leverage our premium global network to sell your property at the best market value.',
    icon: 'TrendingUp'
  },
  {
    id: 'rent',
    title: 'Rent a Space',
    description: 'Find flexible, high-end rental options tailored to your lifestyle needs.',
    icon: 'Key'
  },
  {
    id: 'advisory',
    title: 'Real Estate Advisory',
    description: 'Expert guidance on market trends, investment opportunities, and property valuation.',
    icon: 'Shield'
  },
  {
    id: 'global',
    title: 'Global Concierge',
    description: 'Relocation services and lifestyle management for our international clientele.',
    icon: 'Globe'
  },
  {
    id: 'design',
    title: 'Interior Design',
    description: 'Collaborate with world-class designers to customize your new home before you move in.',
    icon: 'Sparkles'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Eleanor Sterling',
    role: 'Interior Designer',
    quote: 'Luminara transformed how I find inspiration. The visual fidelity of their listings is unmatched.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
    rating: 5
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Tech Entrepreneur',
    quote: 'Efficient, transparent, and incredibly premium. Found my penthouse in under a week.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150',
    rating: 5
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    role: 'Architect',
    quote: 'The attention to detail in the property presentation is exactly what discerning buyers need.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150&h=150',
    rating: 4
  }
];
