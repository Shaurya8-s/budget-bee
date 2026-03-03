"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SignupPage = () => {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const calculateStrength = (pass: string) => {
        if (!pass) return 0;
        let strength = 0;
        if (pass.length > 6) strength += 25;
        if (pass.match(/[A-Z]/)) strength += 25;
        if (pass.match(/[0-9]/)) strength += 25;
        if (pass.match(/[^A-Za-z0-9]/)) strength += 25;
        return strength;
    };

    const strength = calculateStrength(password);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setTimeout(() => {
                router.push("/login");
            }, 1500);
        }, 1500);
    };

    return (
        <div className="flex min-h-screen bg-[#0A0F1C] text-white selection:bg-honey-gold/30">

            {/* Background Decorative Glow */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-5%] h-[800px] w-[800px] rounded-full bg-honey-gold/[0.03] blur-[150px]" />
            </div>

            <div className="flex flex-col lg:flex-row w-full relative z-10">

                {/* Left Side: Branding & Value Prop */}
                <div className="lg:w-1/2 flex flex-col justify-center p-12 lg:p-24 space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-honey-gold to-yellow-600 text-black font-black text-2xl shadow-xl shadow-honey-gold/20">
                            B
                        </div>
                        <span className="font-extrabold tracking-tight text-3xl">Budget Bee</span>
                    </div>

                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                        <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tighter text-white">
                            Build Wealth <br />
                            <span className="text-honey-gold italic">Smarter. 🐝</span>
                        </h1>
                        <p className="text-xl text-gray-400 max-w-md leading-relaxed font-medium">
                            Join the hive and unlock institutional-grade financial intelligence tailored for your future.
                        </p>
                    </div>

                    <div className="space-y-8 pt-8">
                        {[
                            { icon: "🏛️", title: "Institutional Security", desc: "Bank-level encryption at every layer." },
                            { icon: "🧠", title: "AI Hive Mind", desc: "Automated insights that find wealth for you." },
                            { icon: "📈", title: "Wealth Velocity", desc: "Track every asset in a single elite workspace." },
                        ].map((f, i) => (
                            <div key={i} className="flex items-start gap-6 group animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ animationDelay: `${(i + 4) * 150}ms` }}>
                                <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                    {f.icon}
                                </div>
                                <div>
                                    <h4 className="font-black text-white italic tracking-tight">{f.title}</h4>
                                    <p className="text-sm text-gray-500 font-medium">{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-600 pt-12">
                        Secure Entry Protocol v4.0 . 256-Bit SSL
                    </p>
                </div>

                {/* Right Side: Signup Form */}
                <div className="lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-24 bg-white/[0.01] backdrop-blur-3xl border-l border-white/5 group animate-in fade-in slide-in-from-bottom-24 duration-1000 delay-300">
                    {isSuccess ? (
                        <div className="text-center space-y-8 animate-in zoom-in-95 duration-500">
                            <div className="h-24 w-24 rounded-full bg-honey-gold/20 border border-honey-gold/30 flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(250,204,21,0.2)]">
                                <span className="text-4xl">✅</span>
                            </div>
                            <div>
                                <h2 className="text-3xl font-black italic mb-2 text-honey-gold">Hive Access Created</h2>
                                <p className="text-gray-400 font-medium">Authenticating your secure protocol...</p>
                            </div>
                        </div>
                    ) : (
                        <div className="w-full max-w-md space-y-10">
                            <div className="text-center lg:text-left">
                                <h2 className="text-3xl font-black italic tracking-tight mb-2">Create Your Workspace</h2>
                                <p className="text-gray-500 font-medium">Enter your credentials to join the financial elite.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 pl-4">Full Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        placeholder="Johnathan Doe"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-gray-700 focus:outline-none focus:border-honey-gold/50 focus:bg-white/[0.07] transition-all"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 pl-4">Email Address</label>
                                    <input
                                        required
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="john@hive.com"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-gray-700 focus:outline-none focus:border-honey-gold/50 focus:bg-white/[0.07] transition-all"
                                    />
                                </div>

                                <div className="space-y-2 relative">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 pl-4">Secure Password</label>
                                    <input
                                        required
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold placeholder:text-gray-700 focus:outline-none focus:border-honey-gold/50 focus:bg-white/[0.07] transition-all pr-14"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-6 top-[42px] text-gray-500 hover:text-white transition-colors"
                                    >
                                        {showPassword ? "👁️" : "🙈"}
                                    </button>

                                    {/* Strength Indicator */}
                                    <div className="px-4 pt-4 flex gap-2 items-center">
                                        <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full transition-all duration-500 rounded-full ${strength < 50 ? 'bg-red-500' : strength < 100 ? 'bg-amber-500' : 'bg-green-500'
                                                    }`}
                                                style={{ width: `${strength}%` }}
                                            />
                                        </div>
                                        <span className="text-[9px] font-black uppercase tracking-widest text-gray-600">Secure</span>
                                    </div>
                                </div>

                                <button
                                    disabled={isSubmitting}
                                    type="submit"
                                    className="w-full py-5 rounded-2xl bg-gradient-to-br from-honey-gold to-yellow-600 text-black font-black text-[13px] uppercase tracking-widest shadow-xl shadow-honey-gold/10 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                                >
                                    {isSubmitting ? "Syncing Protocols..." : "Initialise My Hive"}
                                </button>
                            </form>

                            <div className="text-center pt-8">
                                <p className="text-sm font-medium text-gray-500">
                                    Already have an active hive? <Link href="/login" className="text-honey-gold font-bold hover:underline underline-offset-8">Portal Access</Link>
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
