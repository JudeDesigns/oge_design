import type { Metadata } from 'next';
import ServicesClient from '@/components/ServicesClient';

export const metadata: Metadata = {
    title: 'Luxury Makeup Services & Pricing | Oge Design Makeup',
    description: 'Explore our curated makeup offerings including the Bridal Suite, Editorial & Runway makeup, Event Glamour, and Private Masterclasses.',
};

export default function Services() {
    return <ServicesClient />;
}
