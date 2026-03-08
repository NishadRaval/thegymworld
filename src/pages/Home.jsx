import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Home() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

    // Parallax values
    const heroImgY = useTransform(scrollYProgress, [0, 0.5], ["0%", "20%"]);
    const textY = useTransform(scrollYProgress, [0, 0.5], ["0%", "50%"]);
    const scaleImg = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

    const marqueeX1 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
    const marqueeX2 = useTransform(scrollYProgress, [0, 1], ["-50%", "0%"]);

    return (
        <div ref={containerRef} className="bg-[#0a0a0a] min-h-[300vh] text-white selection:bg-rose-500/30 overflow-hidden font-sans">

            {/* 1. Hero Section */}
            <section className="relative h-screen flex flex-col items-center justify-center pt-20">
                <motion.div
                    style={{ y: heroImgY, scale: scaleImg }}
                    className="absolute inset-x-0 top-24 bottom-12 md:inset-x-24 md:top-32 md:bottom-24 z-0 overflow-hidden"
                >
                    <div className="absolute inset-0 bg-black/70 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop"
                        alt="Premium Gym Environment"
                        className="w-full h-full object-cover origin-center opacity-80"
                    />
                </motion.div>

                <div className="relative z-10 flex flex-col items-center text-center pointer-events-none w-full">
                    <div className="overflow-hidden w-full">
                        <motion.h1
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                            style={{ y: textY }}
                            className="text-5xl md:text-7xl lg:text-8xl leading-[0.85] font-black uppercase tracking-tighter text-white font-heading"
                        >
                            THE GYM WORLD
                        </motion.h1>
                    </div>
                    <div className="overflow-hidden w-full">
                        <motion.h1
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
                            style={{ y: textY }}
                            className="text-4xl md:text-6xl lg:text-7xl leading-[0.85] font-black uppercase tracking-tighter text-rose-500 font-heading select-none mt-4 md:mt-6"
                        >
                            THE STANDARD
                        </motion.h1>
                    </div>
                </div>

                {/* Exploring CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-12 right-6 md:right-24 z-20"
                >
                    <Link to="/memberships" className="text-xs uppercase tracking-widest font-bold hover:text-rose-500 transition-colors flex items-center gap-4 group">
                        Discover <span className="block w-12 h-[1px] bg-white group-hover:bg-rose-500 transition-colors" />
                    </Link>
                </motion.div>
            </section>

            {/* 2. Marquee Section */}
            <section className="py-32 overflow-hidden flex flex-col gap-4 bg-[#0a0a0a] relative z-20">
                <motion.div style={{ x: marqueeX1 }} className="flex whitespace-nowrap gap-8">
                    <span className="text-6xl md:text-8xl font-bold uppercase tracking-tighter font-heading text-neutral-800">
                        NO EXCUSES — PURE FOCUS — IRON ONLY —
                    </span>
                    <span className="text-6xl md:text-8xl font-bold uppercase tracking-tighter font-heading text-neutral-800">
                        NO EXCUSES — PURE FOCUS — IRON ONLY —
                    </span>
                </motion.div>
                <motion.div style={{ x: marqueeX2 }} className="flex whitespace-nowrap gap-8">
                    <span className="text-6xl md:text-8xl font-bold uppercase tracking-tighter font-heading text-rose-900/40">
                        ELEVATE YOUR MIND — SCULPT YOUR BODY —
                    </span>
                    <span className="text-6xl md:text-8xl font-bold uppercase tracking-tighter font-heading text-rose-900/40">
                        ELEVATE YOUR MIND — SCULPT YOUR BODY —
                    </span>
                </motion.div>
            </section>

            {/* 3. Editorial Reveal Section */}
            <section className="py-32 container mx-auto px-6 md:px-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">
                    <div className="order-2 md:order-1 flex flex-col gap-12">
                        <motion.h2 scrollYProgress={scrollYProgress} className="text-4xl md:text-6xl font-black uppercase tracking-tighter font-heading leading-tight max-w-lg">
                            More than a facility.<br />
                            <span className="text-rose-500">It's a sanctuary.</span>
                        </motion.h2>
                        <p className="text-lg md:text-xl font-medium text-neutral-400 max-w-md leading-relaxed">
                            We removed every distraction, stripping the environment down to its core geometry.
                            Biometric precision meets raw steel in a space designed for elite performance.
                        </p>
                        <Link to="/gallery" className="text-xs font-bold uppercase tracking-widest border-b border-white pb-1 w-max hover:border-rose-500 hover:text-rose-500 transition-colors">
                            View The Space
                        </Link>
                    </div>

                    <div className="order-1 md:order-2 relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
                        <motion.div
                            initial={{ y: "0%" }}
                            whileInView={{ y: "-100%" }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                            className="absolute inset-0 bg-[#0a0a0a] z-10 origin-top"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop"
                            alt="Facility Details"
                            className="w-full h-full object-cover filter grayscale opacity-80 mix-blend-luminosity hover:grayscale-0 hover:opacity-100 transition-all duration-700 cursor-none"
                        />
                    </div>
                </div>
            </section>

        </div>
    );
}
