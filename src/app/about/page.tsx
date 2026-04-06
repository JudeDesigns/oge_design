import type { Metadata } from 'next';
import AboutClient from '@/components/AboutClient';

export const metadata: Metadata = {
    title: 'About Oge | Luxury Makeup Artist in Canada',
    description: 'Discover the philosophy behind Oge Design. A master makeup artist serving Canada, focusing on timeless elegance, high-end bridal, and unparalleled beauty experiences.',
    openGraph: {
        title: 'About Oge | Luxury Makeup Artist',
        description: 'Discover the philosophy behind Oge Design.',
        images: ['/images/artist.png'],
    }
};

export default function About() {
    return <AboutClient />;
}
