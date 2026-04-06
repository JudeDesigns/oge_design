import type { Metadata } from 'next';
import ContactClient from '@/components/ContactClient';

export const metadata: Metadata = {
    title: 'Book Your Session | Oge Design Makeup',
    description: 'Connect with Oge Design to secure your luxury makeup appointment in Canada. Bridal, editorial, and event bookings.',
};

export default function Contact() {
    return <ContactClient />;
}
