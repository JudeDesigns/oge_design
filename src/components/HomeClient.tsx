"use client";
import Image from "next/image";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HomeClient() {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <main className="bg-background min-h-screen selection:bg-accent/40" ref={containerRef}>
            {/* HERO - ULTRA CLEAN & LUXURY */}
            <section className="relative w-full h-[100svh] flex flex-col justify-center items-center overflow-hidden">
                <motion.div
                    style={{ y, opacity }}
                    className="absolute inset-0 z-0 bg-black"
                >
                    <Image
                        src="/images/hero.png"
                        alt="Oge Makeup Artist Hero"
                        fill
                        className="object-cover object-top opacity-80"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-black/40" />
                </motion.div>

                <div className="z-10 relative flex flex-col items-center justify-center text-center w-full max-w-5xl mx-auto px-6 mt-16">
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-white/80 uppercase tracking-[0.3em] text-xs font-semibold mb-8"
                    >
                        Luxury Artistry in Canada
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-white leading-[0.9] tracking-tight mb-8"
                    >
                        A Vision of <br />
                        <span className="italic text-accent font-light">Elegance.</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col items-center gap-8"
                    >
                        <p className="text-white/90 text-sm md:text-base max-w-sm font-light tracking-wide leading-relaxed">
                            An utterly seamless, sophisticated, and premium beauty experience tailored exclusively for your features.
                        </p>
                        <Link
                            href="/contact"
                            className="group flex items-center gap-4 px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold uppercase tracking-[0.2em] transition-all hover:bg-white hover:text-black hover:scale-105"
                        >
                            <span>Reserve Session</span>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* STATEMENT SECTION */}
            <section className="py-40 px-6 md:px-12 bg-background relative z-20">
                <div className="max-w-5xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-3xl md:text-5xl lg:text-6xl font-serif text-primary leading-tight font-light text-balance"
                    >
                        "Curation of beauty through intention. Each layer precisely placed, creating a flawless aesthetic unique to your bone structure."
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="mt-12 flex items-center gap-4 text-xs tracking-[0.2em] uppercase font-semibold text-secondary"
                    >
                        <span className="w-10 h-[1px] bg-secondary" />
                        Oge, Lead Artist
                    </motion.div>
                </div>
            </section>

            {/* THE EXPERIENCE NARRATIVE */}
            <section className="py-32 px-6 md:px-12 bg-white relative z-20">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="flex-1 w-full relative h-[600px] rounded-sm overflow-hidden"
                    >
                        <Image src="/images/portfolio1.png" alt="Editorial Beauty" fill className="object-cover filter contrast-125 saturate-50" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="flex-1 space-y-8"
                    >
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">The Ritual</h3>
                        <h2 className="text-4xl md:text-6xl font-serif text-primary leading-tight">More than a service. A sanctuary.</h2>
                        <div className="space-y-6 text-secondary font-light text-sm md:text-base leading-relaxed">
                            <p>
                                We believe that true beauty is not about transformation, but revelation.
                                When you sit in Oge's chair, you enter a space of immense calm and meticulous focus.
                            </p>
                            <p>
                                Every session begins with a comprehensive skin analysis and preparation ritual using
                                world-renowned, luxury skincare. This ensures your canvas is perfectly hydrated, allowing
                                the subsequent layers of cosmetics to seamlessly meld with your natural complexion.
                            </p>
                            <p>
                                The result? A striking, photogenic luster that feels entirely imperceptible on the skin
                                and lasts from the first photograph to the final dance.
                            </p>
                        </div>
                        <div className="pt-8">
                            <Link href="/about" className="inline-flex pb-2 border-b border-primary text-xs uppercase tracking-[0.2em] font-medium text-primary hover:text-accent hover:border-accent transition-colors">
                                Discover Our Philosophy
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* SERVICES CARD STACKS (iPhone Effect Parallax) */}
            <section className="py-32 px-6 md:px-12 bg-background relative z-20 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                <div className="max-w-7xl mx-auto mb-20 flex justify-between items-end">
                    <h2 className="text-4xl md:text-6xl font-serif text-primary">Signature Services</h2>
                    <Link href="/services" className="hidden md:flex text-xs uppercase tracking-[0.2em] font-medium hover:text-accent transition-colors border-b border-transparent hover:border-accent">
                        View All Menu
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
                    {/* Card 1 */}
                    <div className="relative h-[600px] rounded-3xl overflow-hidden group">
                        <Image src="/images/portfolio1.png" alt="Bridal" fill className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-700" />
                        <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
                            <div>
                                <h3 className="text-white text-3xl font-serif mb-2">Bridal Mastery</h3>
                                <p className="text-white/80 font-light text-sm max-w-xs leading-relaxed">Flawless, long-lasting applications designed to make you glow endlessly throughout your momentous day.</p>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="relative h-[600px] rounded-3xl overflow-hidden group md:mt-16">
                        <div className="absolute inset-0 bg-[#E5D5C5]/20 backdrop-blur-xl z-10" />
                        <Image src="/images/artist.png" alt="Editorial" fill className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                        <div className="absolute bottom-0 left-0 p-8 w-full z-20">
                            <h3 className="text-primary text-3xl font-serif mb-2">Editorial Glamour</h3>
                            <p className="text-primary/80 font-light text-sm max-w-xs leading-relaxed">Striking, creative looks crafted for modern high-fashion aesthetics, studio lighting, and elite events.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* TESTIMONIAL & FINAL CTA */}
            <section className="py-40 px-6 md:px-12 bg-primary text-white text-center relative z-20 flex flex-col items-center justify-center">
                <div className="max-w-4xl mx-auto space-y-12">
                    <p className="text-2xl md:text-4xl font-serif font-light leading-relaxed text-balance text-white/90">
                        "I felt like the absolute most elevated version of myself. Oge's attention to my bone structure and skin undertones was a masterclass in enhancing natural beauty."
                    </p>
                    <p className="text-xs tracking-[0.2em] uppercase font-semibold text-accent">— Elena V., Vogue Bride</p>
                </div>

                <div className="mt-40 space-y-8 flex flex-col items-center">
                    <h2 className="text-5xl md:text-7xl font-serif">Your legacy in portraits starts here.</h2>
                    <Link
                        href="/contact"
                        className="group flex items-center justify-center gap-4 text-xs font-medium uppercase tracking-[0.2em] relative"
                    >
                        <span className="text-white hover:text-accent transition-colors">Reserve Your Date</span>
                        <div className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110">
                            <MoveRight className="w-5 h-5" />
                        </div>
                    </Link>
                </div>
            </section>
        </main>
    );
}
