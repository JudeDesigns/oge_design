"use client";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ServicesClient() {
    const services = [
        {
            title: "Bridal Suite",
            price: "From $350",
            desc: "The ultimate luxury application for your momentous day. This comprehensive package includes an in-depth skin analysis, premium multi-step skin preparation, custom-tailored silk lashes, airbrush perfection, and an extensive touch-up kit designed to keep you utterly flawless from the first tear to the final dance.",
        },
        {
            title: "Editorial & Runway",
            price: "From $250",
            desc: "High-fashion, striking looks conceptualized and tailored specifically for studio lighting, editorial spreads, and high-level productions. Focuses on avant-garde techniques, aggressive highlighting, and striking ocular details.",
        },
        {
            title: "Event Glamour",
            price: "From $180",
            desc: "A meticulous soft or full glam transformation depending on your comfort. Highly requested for Galas, Red Carpets, Black-Tie events, or exclusive celebrations. Expect a radiant, camera-ready finish that withstands shifting lighting environments.",
        },
        {
            title: "Private Masterclass",
            price: "$300 / session",
            desc: "A personalized, intense 2-hour makeup curation class. Learn to elevate your daily routine utilizing techniques mapped precisely to your unique bone structure, eye shape, and skin undertone. Includes a comprehensive product audit of your current vanity.",
        }
    ];

    return (
        <main className="bg-background min-h-screen pt-40 pb-24 px-6 md:px-12 selection:bg-accent/40">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-24 md:w-2/3"
                >
                    <h1 className="text-6xl md:text-8xl font-serif text-primary leading-[0.9] tracking-tight mb-8">
                        Curated <br /> <span className="italic text-secondary font-light">Offerings.</span>
                    </h1>
                    <p className="text-secondary text-base font-light leading-relaxed max-w-lg">
                        We do not merely apply makeup; we orchestrate an experience. All services utilize exclusively high-end, cruelty-free products sourced globally to guarantee maximum longevity and a breathless finish.
                    </p>
                </motion.div>

                <div className="flex flex-col border-t border-primary/10">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="group flex flex-col md:flex-row justify-between items-start md:items-center py-16 border-b border-primary/10 hover:bg-black/5 transition-colors px-4 -mx-4 rounded-xl"
                        >
                            <div className="md:w-[30%] mb-4 md:mb-0">
                                <h3 className="text-3xl font-serif text-primary">{service.title}</h3>
                            </div>
                            <div className="md:w-[45%] mb-8 md:mb-0 pr-8">
                                <p className="text-secondary font-light text-sm leading-relaxed">{service.desc}</p>
                            </div>
                            <div className="md:w-[15%] text-left md:text-right mb-6 md:mb-0">
                                <span className="text-primary font-serif italic text-2xl">{service.price}</span>
                            </div>
                            <div className="md:w-[10%] flex justify-end">
                                <Link href="/contact" className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <MoveRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
