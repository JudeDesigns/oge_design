"use client";
import { motion } from "framer-motion";

export default function ContactClient() {
    return (
        <main className="bg-background min-h-screen pt-40 pb-24 px-6 md:px-12 selection:bg-accent/40">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-20">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 space-y-12"
                >
                    <h1 className="text-6xl md:text-8xl font-serif text-primary leading-[0.9] tracking-tight">
                        Let's <br /> <span className="italic text-secondary font-light">Connect.</span>
                    </h1>
                    <div className="space-y-6">
                        <p className="text-secondary text-sm font-light max-w-sm leading-relaxed">
                            Your legacy begins with a conversation. Whether you are inquiring about a bridal booking 12 months in advance, or a high-fashion editorial shoot next week, we treat every inquiry with the utmost priority.
                        </p>
                        <p className="text-secondary text-sm font-light max-w-sm leading-relaxed">
                            Due to high demand, dates are secured on a first-come, first-served retainer basis. Please provide comprehensive event details below, and our studio coordinator will reach out within 24–48 hours to discuss logistics and scheduling.
                        </p>
                    </div>

                    <div className="pt-12 space-y-8 border-t border-primary/10 max-w-sm">
                        <div>
                            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-2">Direct Inquiry</h4>
                            <p className="text-secondary font-light text-sm">hello@ogedesignmakeup.ca</p>
                        </div>
                        <div>
                            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-2">Studio Location</h4>
                            <p className="text-secondary font-light text-sm">Toronto, ON, Canada</p>
                            <p className="text-secondary font-light text-xs italic mt-1">Available for international travel upon request.</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex-1 lg:max-w-lg"
                >
                    <form className="space-y-10 glass p-8 md:p-12 rounded-2xl shadow-xl">
                        <h3 className="text-2xl font-serif text-primary mb-8 border-b border-primary/10 pb-4">Booking Request</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="relative group">
                                <input type="text" id="name" required className="block w-full border-0 border-b border-primary/30 bg-transparent py-3 px-0 text-primary text-sm focus:ring-0 focus:border-primary transition-colors peer" placeholder=" " />
                                <label htmlFor="name" className="absolute top-3 left-0 text-sm font-light text-secondary transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs">Full Name *</label>
                            </div>
                            <div className="relative group">
                                <input type="email" id="email" required className="block w-full border-0 border-b border-primary/30 bg-transparent py-3 px-0 text-primary text-sm focus:ring-0 focus:border-primary transition-colors peer" placeholder=" " />
                                <label htmlFor="email" className="absolute top-3 left-0 text-sm font-light text-secondary transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs">Email Address *</label>
                            </div>
                        </div>

                        <div className="relative group">
                            <input type="text" id="date" required className="block w-full border-0 border-b border-primary/30 bg-transparent py-3 px-0 text-primary text-sm focus:ring-0 focus:border-primary transition-colors peer" placeholder=" " />
                            <label htmlFor="date" className="absolute top-3 left-0 text-sm font-light text-secondary transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs">Event Date (dd/mm/yyyy) *</label>
                        </div>

                        <div className="relative group text-sm">
                            <select id="service" required className="block w-full border-0 border-b border-primary/30 bg-transparent py-3 px-0 text-primary focus:ring-0 focus:border-primary transition-colors peer appearance-none font-light">
                                <option value="" disabled selected hidden></option>
                                <option className="text-primary bg-background">Bridal Suite</option>
                                <option className="text-primary bg-background">Editorial & Runway</option>
                                <option className="text-primary bg-background">Event Glamour</option>
                                <option className="text-primary bg-background">Private Masterclass</option>
                            </select>
                            <label htmlFor="service" className="absolute top-3 left-0 font-light text-secondary transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs">Service of Interest *</label>
                        </div>

                        <div className="relative group pt-4">
                            <textarea id="message" rows={4} required className="block w-full border-0 border-b border-primary/30 bg-transparent py-3 px-0 text-primary text-sm focus:ring-0 focus:border-primary transition-colors resize-none peer" placeholder=" "></textarea>
                            <label htmlFor="message" className="absolute top-7 left-0 text-sm font-light text-secondary transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-2 peer-valid:text-xs">Event Location, Party Size, Details *</label>
                        </div>

                        <button type="button" className="w-full bg-primary text-white py-5 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-accent hover:text-primary transition-colors shadow-md">
                            Submit Inquiry
                        </button>
                    </form>
                </motion.div>
            </div>
        </main>
    );
}
