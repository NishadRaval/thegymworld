import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const images = [
    { src: "https://images.unsplash.com/photo-1540496905036-5937c10647cc", title: "THE FLOOR" },
    { src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b", title: "CARDIO" },
    { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48", title: "FUNCTIONAL" },
    { src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e", title: "MACHINES" },
    { src: "https://images.unsplash.com/photo-1576678927484-cc907957088c", title: "STUDIO" },
    { src: "https://images.unsplash.com/photo-1517838277534-f3f952fa5143", title: "RECOVERY" }
];

export default function Gallery() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start start", "end end"] });

    // Convert vertical scroll progress to horizontal translation
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-[#0a0a0a] selection:bg-rose-500/30">

            <div className="sticky top-0 h-screen w-full flex flex-col overflow-hidden">

                {/* Fixed Header Above Images */}
                <div className="absolute top-8 md:top-16 left-6 md:left-24 z-20">
                    <h1 className="text-5xl md:text-7xl font-black font-heading text-white uppercase tracking-tighter leading-none">
                        THE <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-rose-700">FACILITY</span>
                    </h1>
                </div>

                <div className="flex-1 flex items-end pb-24 md:pb-32">
                    <motion.div style={{ x }} className="flex gap-8 md:gap-16 px-6 md:px-24 pl-[100vw] h-[55vh] items-center w-max">
                        {images.map((img, idx) => (
                            <div key={idx} className="relative w-[80vw] md:w-[50vw] h-[45vh] md:h-[55vh] shrink-0 group overflow-hidden bg-[#111]">
                                <motion.img
                                    src={`${img.src}?q=80&w=2070&auto=format&fit=crop`}
                                    alt={img.title}
                                    className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 group-hover:brightness-100 transition-all duration-1000 ease-out origin-center"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
                                <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 overflow-hidden pointer-events-none z-10">
                                    <motion.h2 className="text-2xl md:text-5xl font-black font-heading text-white uppercase tracking-tighter translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.76,0,0.24,1]">
                                        {img.title}
                                    </motion.h2>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Scroll Progress Indicator */}
                <div className="absolute bottom-8 left-6 md:left-24 flex items-center gap-6 pointer-events-none z-20">
                    <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-neutral-400">Scroll to explore</span>
                    <div className="w-32 md:w-64 h-[2px] bg-white/20 relative overflow-hidden">
                        <motion.div
                            className="absolute inset-y-0 left-0 bg-white"
                            style={{ width: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
