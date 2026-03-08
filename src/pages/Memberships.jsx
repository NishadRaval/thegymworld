import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cn } from '../utils';

const plans = [
    {
        id: "01",
        name: "MONTHLY",
        price: "$49",
        features: [
            "Access to all equipment",
            "Free locker usage",
            "1 PT Session",
            "24/7 Facility Access"
        ]
    },
    {
        id: "02",
        name: "QUARTERLY",
        price: "$129",
        features: [
            "Everything in Monthly",
            "Customized Diet Plan",
            "3 PT Sessions",
            "Guest Pass (1/month)",
            "Priority Support"
        ]
    },
    {
        id: "03",
        name: "ANNUALLY",
        price: "$399",
        features: [
            "Everything in Quarterly",
            "Unlimited Group Classes",
            "Premium Supplements Kit",
            "VIP Reserved Locker",
            "Exclusive Merch Pack"
        ]
    }
];

export default function Memberships() {
    const [expanded, setExpanded] = useState("02"); // default open

    return (
        <div className="min-h-screen bg-[#0a0a0a] pt-32 pb-32 text-white selection:bg-rose-500/30 font-sans">

            <div className="container mx-auto px-6 md:px-24">

                {/* Header */}
                <header className="mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    >
                        <h1 className="text-4xl md:text-6xl font-black font-heading uppercase tracking-tighter mb-6 leading-tight">
                            COMMITMENT <br />
                            <span className="text-rose-500">LEVELS</span>
                        </h1>
                        <p className="text-neutral-400 text-lg md:text-xl max-w-xl font-medium">
                            Choose the absolute best plan tailored to your dedication level. No hidden fees. Pure results.
                        </p>
                    </motion.div>
                </header>

                {/* Accordion List */}
                <div className="border-t border-white/20">
                    {plans.map((plan, index) => {
                        const isExpanded = expanded === plan.id;

                        return (
                            <motion.div
                                key={plan.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                                className="border-b border-white/20 overflow-hidden group"
                            >
                                <button
                                    onClick={() => setExpanded(isExpanded ? false : plan.id)}
                                    className="w-full py-8 md:py-12 flex items-center justify-between text-left focus:outline-none"
                                >
                                    <div className="flex items-center gap-6 md:gap-16">
                                        <span className="text-sm md:text-lg font-bold font-heading text-neutral-500">
                                            {plan.id}
                                        </span>
                                        <h2 className={cn(
                                            "text-3xl md:text-5xl font-black font-heading uppercase tracking-tighter transition-colors duration-500",
                                            isExpanded ? "text-rose-500" : "text-white group-hover:text-rose-300"
                                        )}>
                                            {plan.name}
                                        </h2>
                                    </div>
                                    <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                                        <span className="absolute w-full h-[2px] bg-white transition-transform duration-500" />
                                        <span className={cn(
                                            "absolute h-full w-[2px] bg-white transition-transform duration-500",
                                            isExpanded ? "rotate-90 scale-0" : "rotate-0 scale-100"
                                        )} />
                                    </div>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                                        >
                                            <div className="pb-12 md:pb-16 pt-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 md:pl-28">

                                                <div className="max-w-md w-full">
                                                    <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-6">Includes</h4>
                                                    <ul className="space-y-4">
                                                        {plan.features.map((feature, i) => (
                                                            <li key={i} className="flex items-start gap-4 text-neutral-300 text-lg">
                                                                <span className="text-rose-500 mt-1.5">•</span>
                                                                {feature}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                <div className="flex flex-col items-start md:items-end gap-6 w-full md:w-auto">
                                                    <div className="text-5xl md:text-7xl font-black font-heading tracking-tighter">
                                                        {plan.price}
                                                    </div>
                                                    <Link
                                                        to="/contact"
                                                        className="px-10 py-5 bg-white text-[#0a0a0a] hover:bg-rose-500 hover:text-white transition-colors duration-300 font-bold uppercase tracking-widest text-sm rounded-full w-full md:w-auto text-center"
                                                    >
                                                        Secure This Plan
                                                    </Link>
                                                </div>

                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}
