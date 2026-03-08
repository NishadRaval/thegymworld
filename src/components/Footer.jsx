import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-[#0a0a0a] border-t border-white/20 pt-24 pb-12 relative z-10 selection:bg-rose-500/30 overflow-hidden font-sans">
            <div className="container mx-auto px-6 md:px-24">

                {/* Clean Branding CTA */}
                <div className="mb-24 flex flex-col gap-8 md:flex-row md:items-center justify-between">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black uppercase font-heading tracking-tighter leading-none text-white max-w-2xl">
                            READY TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-rose-700 outline-text">START?</span>
                        </h2>
                    </div>
                    <div>
                        <Link
                            to="/memberships"
                            className="inline-block border border-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-rose-500 hover:border-rose-500 hover:text-white transition-colors text-white"
                        >
                            View Memberships
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-8 border-t border-white/20 pt-16 mb-24">

                    <div className="md:col-span-2">
                        <Link to="/" className="inline-block mb-6">
                            <span className="text-3xl font-black tracking-tight text-white uppercase font-heading">
                                THE GYM<span className="text-rose-500">WORLD</span>
                            </span>
                        </Link>
                        <p className="text-neutral-400 text-sm font-medium leading-relaxed">
                            No excuses. Pure focus. <br /> Iron only.
                        </p>
                    </div>

                    <div className="md:col-span-1">
                        <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest">Navigation</h4>
                        <ul className="space-y-4 text-sm font-medium text-neutral-400">
                            {['Home', 'Memberships', 'Gallery', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="hover:text-rose-500 transition-colors uppercase tracking-widest inline-block">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-1">
                        <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest">Social</h4>
                        <ul className="space-y-4 text-sm font-medium text-neutral-400">
                            <li><a href="#" className="hover:text-rose-500 transition-colors uppercase tracking-widest inline-block">Instagram</a></li>
                            <li><a href="#" className="hover:text-rose-500 transition-colors uppercase tracking-widest inline-block">Twitter</a></li>
                            <li><a href="#" className="hover:text-rose-500 transition-colors uppercase tracking-widest inline-block">YouTube</a></li>
                        </ul>
                    </div>

                    <div className="md:col-span-1">
                        <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest">Visit</h4>
                        <address className="not-italic space-y-4 text-sm font-medium text-neutral-400">
                            <p className="leading-relaxed">
                                Shivam Plaza, GF<br />
                                Jilla Panchayat Rd<br />
                                Amreli, Gujarat 365601
                            </p>
                        </address>
                    </div>

                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/10 text-xs font-bold uppercase tracking-widest text-neutral-600 pb-4">
                    <p>&copy; {new Date().getFullYear()} The Gym World Amreli.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    </div>
                </div>

                {/* Watermark */}
                <div className="text-center pb-8 pt-4">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-700 font-bold">
                        Website demo by <span className="text-rose-500">Nishad</span>
                    </p>
                </div>

            </div>
        </footer>
    );
}
