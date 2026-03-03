"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const LoginPage = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSyncing, setIsSyncing] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSyncing(true);

        // Simulate Secure Auth
        setTimeout(() => {
            router.push("/dashboard");
        }, 2000);
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#0B0F19] text-white p-6 selection:bg-honey-gold/30">

            {/* Background Ambience */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] h-[700px] w-[700px] rounded-full bg-honey-gold/[0.04] blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-blue-500/[0.02] blur-[100px]" />
            </div>

            <div className="w-full max-w-lg relative z-10 animate-in fade-in slide-in-from-bottom-12 duration-1000">

                {/* Success / Loading Overlay */}
                {isSyncing && (
                    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0F19]/60 backdrop-blur-2xl rounded-[48px] animate-in fade-in duration-500 border border-white/5">
                        <div className="relative h-20 w-20 flex items-center justify-center mb-8">
                            <div className="absolute inset-0 rounded-full border-t-2 border-honey-gold animate-spin" />
                            <span className="text-honey-gold text-2xl">🐝</span>
                        </div>
                        <h2 className="text-2xl font-black italic tracking-tighter mb-2">Authenticating Protocol</h2>
                        <p className="text-gray-500 text-xs font-black uppercase tracking-widest italic">Verifying Shaurya's Hive...</p>
                    </div>
                )}

                <div className="text-center mb-16 space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                    <div className="h-16 w-16 mx-auto flex items-center justify-center rounded-[24px] bg-gradient-to-br from-honey-gold to-yellow-600 shadow-[0_15px_30px_rgba(250,204,21,0.2)]">
                        <span className="text-3xl font-black text-black">B</span>
                    </div>
                    <h1 className="text-4xl font-black tracking-tight leading-tight text-white">
                        Welcome Back to <br />
                        <span className="text-honey-gold italic">Budget Bee 🐝</span>
                    </h1>
                    <p className="text-gray-500 font-medium tracking-wide">Enter your credentials to access your finance hive.</p>
                </div>

                <div className="rounded-[48px] border border-white/10 bg-white/[0.02] backdrop-blur-3xl p-10 lg:p-14 shadow-2xl relative overflow-hidden group animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-400">

                    <div className="absolute top-0 right-0 h-32 w-32 bg-honey-gold/[0.02] blur-[40px] rounded-full" />

                    <form onSubmit={handleLogin} className="space-y-8 relative z-10">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-4">Hive Identity</label>
                            <input
                                required
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-sm font-bold placeholder:text-gray-700 focus:outline-none focus:border-honey-gold/30 focus:bg-white/[0.08] transition-all"
                            />
                        </div>

                        <div className="space-y-3 relative">
                            <div className="flex justify-between items-center ml-4 pr-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Secure Protocol</label>
                                <Link href="#" className="text-[9px] font-black uppercase tracking-widest text-honey-gold hover:underline">Forgot Key?</Link>
                            </div>
                            <input
                                required
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-sm font-bold placeholder:text-gray-700 focus:outline-none focus:border-honey-gold/30 focus:bg-white/[0.08] transition-all"
                            />
                            <button
                                type="button"
                                className="absolute right-8 top-[50px] text-gray-500 hover:text-honey-gold transition-colors"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "👁️" : "🙈"}
                            </button>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-6 rounded-3xl bg-gradient-to-br from-honey-gold to-yellow-600 text-black font-black text-sm uppercase tracking-[0.2em] shadow-[0_15px_30px_rgba(250,204,21,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                        >
                            Authorise Entrance
                        </button>

                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/5"></div>
                            </div>
                            <div className="relative flex justify-center text-[9px] font-black uppercase tracking-[0.4em] text-gray-600">
                                <span className="bg-[#0B0F19] px-4">Hive Network v4</span>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="w-full py-5 rounded-3xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10 transition-all flex items-center justify-center gap-4"
                        >
                            <span className="text-lg">💠</span> Sync with Google
                        </button>
                    </form>
                </div>

                <div className="text-center mt-12">
                    <p className="text-sm font-medium text-gray-500 italic">
                        First time in the hive? <Link href="/signup" className="text-honey-gold font-bold hover:underline underline-offset-8">Join the Hierarchy</Link>
                    </p>
                </div>

                {/* Technical Label */}
                <div className="mt-20 text-center flex items-center justify-center gap-6 opacity-40">
                    <span className="h-px w-12 bg-white/10" />
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 italic">Secure Finance Hub . Hive protocols active</p>
                    <span className="h-px w-12 bg-white/10" />
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
