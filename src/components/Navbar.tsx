"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/services", label: "Services" },
        { href: "/portfolio", label: "Portfolio" },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 flex items-center justify-between ${scrolled ? "w-[95%] md:w-[70%] max-w-5xl glass shadow-lg rounded-full px-6 py-3" : "w-full px-6 py-6 md:px-12"
                }`}
        >
            <Link href="/" className="text-xl md:text-2xl font-serif text-primary tracking-wide">
                OGE DESIGN
            </Link>

            <div className={`hidden md:flex gap-8 items-center ${scrolled ? "mx-auto" : "absolute left-1/2 -translate-x-1/2"}`}>
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors hover:text-primary ${pathname === link.href ? "text-primary" : "text-secondary"
                            }`}
                    >
                        {link.label}
                    </Link>
                ))}
            </div>

            <Link
                href="/contact"
                className="hidden md:inline-flex px-6 py-2.5 bg-primary text-white rounded-full text-xs uppercase tracking-[0.1em] font-medium hover:bg-black/80 transition-all shadow-md hover:shadow-lg"
            >
                Book Now
            </Link>
        </motion.nav>
    );
}
