import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import { Loader2, ArrowLeft } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await signInWithEmailAndPassword(auth, email, password);
            setLoading(false);
            navigate('/dashboard');
        } catch (error) {
            setLoading(false);
            setError("Access denied. Invalid credentials.");
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col justify-center p-6 lg:p-24 selection:bg-rose-500/30">

            <Link to="/" className="fixed top-8 left-6 md:left-24 flex items-center gap-4 text-neutral-500 hover:text-white transition-colors z-20 group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="text-xs font-bold uppercase tracking-widest">Return Base</span>
            </Link>

            <div className="container mx-auto max-w-5xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-12 items-center">

                    {/* Left: Branding */}
                    <div className="hidden lg:flex flex-col gap-8">
                        <motion.h1
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                            className="text-5xl md:text-6xl font-black font-heading uppercase tracking-tighter leading-none"
                        >
                            SECURE <br /> <span className="text-zinc-700">PORTAL.</span>
                        </motion.h1>
                        <p className="text-neutral-500 text-lg font-medium leading-relaxed max-w-md">
                            Authorized personnel only. Authenticate to manage the facility, members, and operations.
                        </p>
                    </div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                        className="w-full max-w-md mx-auto"
                    >
                        <h2 className="lg:hidden text-4xl font-black font-heading uppercase tracking-tighter mb-12">
                            SECURE <span className="text-zinc-700">PORTAL.</span>
                        </h2>

                        {error && (
                            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-500 px-6 py-4 mb-8 text-sm font-bold uppercase tracking-widest text-center">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin} className="flex flex-col gap-12">

                            <div className="relative group">
                                <label className="text-xs font-bold tracking-widest uppercase text-neutral-500 mb-4 block">01 / Credentials</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-2xl font-bold font-heading focus:outline-none focus:border-rose-500 transition-colors placeholder:text-white/10"
                                    placeholder="admin@gymworld.com"
                                />
                            </div>

                            <div className="relative group">
                                <label className="text-xs font-bold tracking-widest uppercase text-neutral-500 mb-4 block">02 / Access Key</label>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-2xl font-bold font-heading focus:outline-none focus:border-rose-500 transition-colors placeholder:text-white/10 tracking-widest"
                                    placeholder="••••••••"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="group relative w-full mt-4"
                            >
                                <span className="absolute inset-0 bg-white transition-transform duration-500 ease-out group-hover:scale-[1.02]" />
                                <span className="relative flex items-center justify-center gap-3 px-12 py-5 text-[#0a0a0a] font-bold uppercase tracking-widest text-sm">
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Authorize Access'}
                                </span>
                            </button>

                        </form>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
