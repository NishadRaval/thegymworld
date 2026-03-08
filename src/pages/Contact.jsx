import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <div className="min-h-screen bg-[#0a0a0a] pt-32 pb-32 text-white selection:bg-rose-500/30">
            <div className="container mx-auto px-6 md:px-24 w-full max-w-none">

                <header className="mb-24 md:mb-40 border-b border-white/20 pb-12">
                    <div className="overflow-hidden">
                        <motion.h1
                            initial={{ opacity: 0, y: "100%" }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                            className="text-6xl md:text-8xl leading-none font-black font-heading uppercase tracking-tighter"
                        >
                            START A <br /> <span className="text-rose-500">DIALOGUE.</span>
                        </motion.h1>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-24 md:gap-8">

                    {/* Left: Info */}
                    <div className="md:col-span-5 flex flex-col gap-16 md:gap-24">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-6 flex items-center gap-4">
                                <span className="w-2 h-2 rounded-full bg-rose-500"></span> Headquarters
                            </h3>
                            <address className="text-2xl md:text-3xl font-medium leading-snug font-heading not-italic text-neutral-300">
                                Shivam Plaza, GF<br />
                                Jilla Panchayat Rd, Amreli<br />
                                Gujarat 365601
                            </address>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-6 flex items-center gap-4">
                                <span className="w-2 h-2 rounded-full bg-rose-500"></span> Direct Connect
                            </h3>
                            <a href="tel:+919499866664" className="text-2xl md:text-3xl font-medium font-heading text-neutral-300 hover:text-rose-500 transition-colors block mb-2 w-max">+91 94998 66664</a>
                            <a href="mailto:hello@gymworld.com" className="text-2xl md:text-3xl font-medium font-heading text-neutral-300 hover:text-rose-500 transition-colors block w-max">hello@gymworld.com</a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-6 flex items-center gap-4">
                                <span className="w-2 h-2 rounded-full bg-rose-500"></span> Socials
                            </h3>
                            <div className="flex gap-8 text-xl font-medium font-heading">
                                <a href="#" className="text-neutral-300 hover:text-rose-500 transition-colors uppercase">Instagram</a>
                                <a href="#" className="text-neutral-300 hover:text-rose-500 transition-colors uppercase">Twitter</a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="md:col-span-7 md:pl-16 lg:pl-32"
                    >
                        <form className="flex flex-col gap-12 md:gap-16">
                            <div className="relative group">
                                <label className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4 block">01 / What is your name?</label>
                                <input
                                    type="text"
                                    placeholder="Jane Doe"
                                    className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-3xl font-bold font-heading focus:outline-none focus:border-rose-500 transition-colors placeholder:text-white/10"
                                />
                            </div>

                            <div className="relative group">
                                <label className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4 block">02 / What is your email?</label>
                                <input
                                    type="email"
                                    placeholder="jane@example.com"
                                    className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-3xl font-bold font-heading focus:outline-none focus:border-rose-500 transition-colors placeholder:text-white/10"
                                />
                            </div>

                            <div className="relative group">
                                <label className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4 block">03 / How can we help?</label>
                                <textarea
                                    rows="4"
                                    placeholder="Tell us about your goals..."
                                    className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-3xl font-bold font-heading focus:outline-none focus:border-rose-500 transition-colors resize-none placeholder:text-white/10"
                                ></textarea>
                            </div>

                            <button type="button" className="group relative w-full md:w-auto self-start mt-4">
                                <span className="absolute inset-0 bg-white rounded-full transition-transform duration-500 ease-out group-hover:scale-105" />
                                <span className="relative block px-12 py-5 text-[#0a0a0a] font-bold uppercase tracking-widest text-sm text-center">
                                    Transmit Message
                                </span>
                            </button>
                        </form>
                    </motion.div>

                </div>

                {/* Google Maps Embed */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="mt-32 w-full h-[50vh] md:h-[70vh] filter grayscale contrast-125 hover:grayscale-0 transition-all duration-1000 border border-white/10"
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3709.5760655091262!2d71.2151233742566!3d21.60246496782899!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395881f1d050b91d%3A0xf7b96927f5945c44!2sThe%20Gym%20World%20Amreli!5e0!3m2!1sen!2sin!4v1772961591395!5m2!1sen!2sin"
                        className="w-full h-full border-0"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="The Gym World Amreli Location"
                    ></iframe>
                </motion.div>

            </div>
        </div>
    );
}
