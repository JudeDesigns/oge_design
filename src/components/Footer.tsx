"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 py-24 px-6 md:px-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                <div className="col-span-1 md:col-span-2 space-y-6">
                    <h2 className="text-4xl lg:text-5xl font-serif text-primary">OGE DESIGN</h2>
                    <p className="text-secondary max-w-sm text-sm leading-relaxed font-light">
                        Elevating beauty through precision and artistry. A premium makeup experience tailored exclusively for your most memorable moments in Canada.
                    </p>
                </div>

                <div className="space-y-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Explore</h3>
                    <div className="flex flex-col gap-4">
                        <Link href="/about" className="text-sm text-secondary hover:text-primary transition-colors">Biography</Link>
                        <Link href="/portfolio" className="text-sm text-secondary hover:text-primary transition-colors">Portfolio</Link>
                        <Link href="/services" className="text-sm text-secondary hover:text-primary transition-colors">Services</Link>
                    </div>
                </div>

                <div className="space-y-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Connect</h3>
                    <div className="flex flex-col gap-4">
                        <a href="#" className="text-sm text-secondary hover:text-primary transition-colors flex items-center gap-2">
                            Instagram
                        </a>
                        <a href="mailto:hello@ogedesignmakeup.ca" className="text-sm text-secondary hover:text-primary transition-colors flex items-center gap-2">
                            Email Studio
                        </a>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary/60">
                <p>&copy; {new Date().getFullYear()} Oge Design Makeup Studio.</p>
                <p>Designed with exceptional precision.</p>
            </div>
        </footer>
    );
}
