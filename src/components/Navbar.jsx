import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../utils";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Memberships", path: "/memberships" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isOpen]);

    return (
        <>
            <nav className="fixed top-0 w-full z-[150] mix-blend-difference pb-4 pt-8">
                <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
                    <Link to="/" className="text-white text-xl md:text-2xl font-bold tracking-tighter uppercase font-heading" onClick={() => setIsOpen(false)}>
                        THE GYM WORLD
                    </Link>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-white flex items-center gap-3 text-sm font-bold uppercase tracking-widest group outline-none"
                    >
                        <span className="relative overflow-hidden h-5 inline-block hidden md:block">
                            <span className="flex flex-col transition-transform duration-500 group-hover:-translate-y-5">
                                <span>{isOpen ? 'Close' : 'Menu'}</span>
                                <span className="text-rose-500">{isOpen ? 'Close' : 'Menu'}</span>
                            </span>
                        </span>
                        <div className="w-8 flex flex-col gap-1.5 items-end">
                            <motion.span animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 6 : 0 }} className="w-full h-[2px] bg-current origin-center transition-all bg-white" />
                            <motion.span animate={{ width: isOpen ? '100%' : '60%', rotate: isOpen ? -45 : 0, y: isOpen ? -2 : 0 }} className="h-[2px] bg-current origin-center transition-all bg-white" />
                        </div>
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
                        animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
                        exit={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
                        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                        className="fixed inset-0 bg-slate-950 z-[140] flex flex-col justify-center px-6 md:px-24"
                    >
                        <div className="flex flex-col gap-4 md:gap-8 max-w-7xl mx-auto w-full">
                            {navLinks.map((link, i) => (
                                <div key={link.name} className="overflow-hidden">
                                    <motion.div
                                        initial={{ y: "100%" }}
                                        animate={{ y: 0 }}
                                        exit={{ y: "-100%" }}
                                        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i }}
                                    >
                                        <Link
                                            to={link.path}
                                            onClick={() => setIsOpen(false)}
                                            className={cn(
                                                "text-5xl md:text-8xl font-black uppercase font-heading tracking-tighter transition-colors hover:text-white inline-block",
                                                location.pathname === link.path ? "text-rose-500" : "text-neutral-500"
                                            )}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                </div>
                            ))}
                        </div>

                        <div className="absolute bottom-12 left-6 md:left-auto md:right-24 flex flex-col md:flex-row gap-8 md:gap-24">
                            <div className="overflow-hidden">
                                <motion.div
                                    initial={{ y: "100%" }}
                                    animate={{ y: 0 }}
                                    exit={{ y: "-100%" }}
                                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
                                >
                                    <h4 className="text-xs font-bold uppercase tracking-widest mb-2 text-neutral-500">Socials</h4>
                                    <div className="flex gap-6">
                                        <a href="#" className="text-sm font-medium text-white hover:text-rose-500 transition-colors">Instagram</a>
                                        <a href="#" className="text-sm font-medium text-white hover:text-rose-500 transition-colors">Twitter</a>
                                    </div>
                                </motion.div>
                            </div>
                            <div className="overflow-hidden">
                                <motion.div
                                    initial={{ y: "100%" }}
                                    animate={{ y: 0 }}
                                    exit={{ y: "-100%" }}
                                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
                                >
                                    <h4 className="text-xs font-bold uppercase tracking-widest mb-2 text-neutral-500">Staff Area</h4>
                                    <Link to="/staff-login" onClick={() => setIsOpen(false)} className="text-sm font-medium text-white hover:text-rose-500 transition-colors">Portal Access</Link>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
