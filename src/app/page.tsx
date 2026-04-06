import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';

export const metadata: Metadata = {
  title: 'Oge Design Makeup | Luxury Bridal & Editorial Artist in Canada',
  description: 'Experience the pinnacle of luxury makeup artistry with Oge Design. Specializing in flawless bridal, editorial, and high-fashion glamour across Canada. Book your premium session today.',
  keywords: ['Luxury Makeup Artist Canada', 'Bridal Makeup Toronto', 'Editorial Makeup Artist', 'Oge Design Makeup', 'High-end Beauty Services'],
  openGraph: {
    title: 'Oge Design Makeup | Luxury Bridal & Editorial Artist in Canada',
    description: 'Experience the pinnacle of luxury makeup artistry with Oge Design. Specializing in flawless bridal, editorial, and high-fashion glamour across Canada.',
    images: ['/images/hero.png'],
  }
};

export default function Home() {
  return <HomeClient />;
}
