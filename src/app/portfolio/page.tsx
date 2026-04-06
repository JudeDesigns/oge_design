import type { Metadata } from 'next';
import PortfolioClient from '@/components/PortfolioClient';

export const metadata: Metadata = {
    title: 'Portfolio & Archive | Flawless Makeup by Oge',
    description: 'View the stunning makeup portfolio of Oge Design. A curated archive of flawless bridal, editorial, and event makeup looks.',
};

export default function Portfolio() {
    return <PortfolioClient />;
}
