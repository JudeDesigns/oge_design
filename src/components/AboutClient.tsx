"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutClient() {
    return (
        <main className="bg-background min-h-screen pt-32 pb-24 px-6 md:px-12 selection:bg-accent/40">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 w-full relative h-[70vh] lg:h-[85vh] rounded-sm overflow-hidden"
                >
                    <Image src="/images/artist.png" alt="Oge, the Makeup Artist" fill className="object-cover object-top filter contrast-125 saturate-50" priority />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 space-y-12 lg:py-20"
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-primary leading-[1] tracking-tight text-balance">
                        The Visionary of <span className="italic text-secondary font-light">Elegance.</span>
                    </h1>

                    <div className="space-y-8 max-w-lg">
                        <p className="text-secondary leading-relaxed font-light text-sm md:text-base">
                            Hi, I'm Oge. For over a decade, I have dedicated myself to mastering the elusive balance between high-end glamour and authentic, breathable beauty. My journey into makeup artistry was born not out of a desire to mask, but to elevate and reveal the exquisite natural canvas of every face I touch.
                        </p>
                        <p className="text-secondary leading-relaxed font-light text-sm md:text-base">
                            Operating out of Canada, my studio has become a sanctuary for hundreds of brides, models, and distinguished women seeking an unparalleled aesthetic experience. I believe that makeup is a highly intimate service—it requires trust, precision, and an intuitive understanding of skin, lighting, and longevity.
                        </p>
                        <p className="text-secondary leading-relaxed font-light text-sm md:text-base italic text-primary/80">
                            "Every stroke is intentional. Every tone is harmonized. Your face is the canvas, and I am simply here to illuminate the masterpiece."
                        </p>
                    </div>

                    <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row gap-8">
                        <div>
                            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-1">Established</p>
                            <p className="text-secondary font-light text-sm">2014</p>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-1">Location</p>
                            <p className="text-secondary font-light text-sm">Canada, Worldwide Travel</p>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-1">Specialty</p>
                            <p className="text-secondary font-light text-sm">Luxury Bridal & Editorial</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
