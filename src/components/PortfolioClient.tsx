"use client";
import { motion } from "framer-motion";

export default function PortfolioClient() {
    const images = [
        { src: "/images/portfolio1.png", title: "Soft Bride" },
        { src: "/images/hero.png", title: "Editorial Rose" },
        { src: "/images/artist.png", title: "Oge Studio" },
        { src: "/images/portfolio1.png", title: "Midnight Glam" },
        { src: "/images/hero.png", title: "Bridal Suite" },
        { src: "/images/artist.png", title: "Behind The Scenes" },
    ];

    return (
        <main className="min-h-screen pt-40 pb-24 px-6 md:px-12 bg-background selection:bg-accent/40">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12"
                >
                    <h1 className="text-6xl md:text-8xl font-serif text-primary leading-[0.9] tracking-tight">
                        The <span className="italic text-secondary font-light">Archive.</span>
                    </h1>
                    <div className="flex items-end">
                        <p className="text-secondary font-light text-sm leading-relaxed max-w-sm">
                            A carefully curated gallery of our most striking transformations. We pride ourselves on versatility, moving seamlessly between the ethereal glow of a bride to the dramatic, sharp contours demanded by high-fashion editorial.
                        </p>
                    </div>
                </motion.div>

                <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
                    {images.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: (flexBasis(i)) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="relative overflow-hidden cursor-pointer group rounded-sm"
                        >
                            <img
                                src={item.src}
                                alt={item.title}
                                className="w-full h-auto object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 filter contrast-125 saturate-50"
                            />
                            <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/40 flex items-center justify-center" />
                            <div className="absolute inset-0 flex items-end justify-start p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
                                <span className="text-white font-serif text-2xl tracking-wide">{item.title}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}

// Just a pseudo random staggering to make columns animate non-linearly
const flexBasis = (i: number) => [0, 2, 1, 3, 1, 2, 0, 3, 1][i % 9];
