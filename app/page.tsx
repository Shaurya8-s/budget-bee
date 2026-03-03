"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const LandingPage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen bg-[#0A0F1C] text-white font-sans selection:bg-honey-gold/30 transition-all duration-1000 overflow-x-hidden ${isLoaded ? "opacity-100" : "opacity-0"}`}>

      {/* Background Ambience & Animated Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] h-[800px] w-[800px] rounded-full bg-honey-gold/[0.04] blur-[160px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] left-[-5%] h-[700px] w-[700px] rounded-full bg-blue-500/[0.03] blur-[160px] animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[1000px] w-[1000px] rounded-full bg-purple-500/[0.01] blur-[200px]" />

        {/* Decorative Floating Elements */}
        <div className="absolute top-[20%] left-[15%] h-64 w-64 rounded-full border border-white/[0.03] animate-float rotate-12" style={{ animationDelay: '0s' }} />
        <div className="absolute bottom-[20%] right-[10%] h-96 w-96 rounded-full border border-white/[0.02] animate-float-delayed -rotate-45" style={{ animationDelay: '2s' }} />
      </div>

      {/* Glassmorphic Navbar */}
      <nav className="fixed top-0 left-0 w-full h-24 border-b border-white/5 bg-[#0A0F1C]/40 backdrop-blur-2xl z-[100] px-8 xl:px-24 flex items-center justify-between animate-in slide-in-from-top-full duration-1000 ease-out">
        <div className="flex items-center gap-4 group cursor-pointer transition-transform duration-500 hover:scale-[1.02]">
          <div className="h-11 w-11 flex items-center justify-center rounded-2xl bg-gradient-to-br from-honey-gold to-yellow-600 text-black font-black text-2xl shadow-xl shadow-honey-gold/20 group-hover:rotate-[360deg] transition-all duration-1000">
            B
          </div>
          <span className="font-black tracking-tight text-3xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Budget Bee</span>
        </div>
        <div className="flex items-center gap-12">
          <Link href="/login" className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-400 hover:text-honey-gold transition-all duration-300">Portal Access</Link>
          <Link href="/signup" className="px-10 py-4 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-2xl shadow-white/5 hover:bg-honey-gold hover:text-black">
            Join The Hive
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 pt-64 pb-32 px-8 xl:px-24 flex flex-col items-center text-center">

        {/* Subtitle Badge */}
        <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white/[0.03] border border-white/10 mb-16 animate-in fade-in zoom-in duration-1000 delay-300 shadow-2xl">
          <span className="h-2 w-2 rounded-full bg-honey-gold animate-ping" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Sovereign Wealth Management Engine</span>
        </div>

        {/* Primary Headline */}
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-10 max-w-6xl leading-[0.85] animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
          Sovereign Control of Your <span className="italic relative">
            Financial
            <span className="absolute -bottom-4 left-0 w-full h-2 bg-honey-gold/20 blur-xl" />
          </span> Destiny.
        </h1>

        {/* Body Text */}
        <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mb-20 leading-relaxed font-medium animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
          The ultra-premium workspace for systemic wealth generation. Unified intelligence, local encryption, and seamless synchronization.
        </p>

        {/* CTA Container */}
        <div className="flex flex-col sm:flex-row gap-10 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-1000">
          <Link href="/signup" className="relative group px-16 py-6 rounded-[32px] bg-white text-black font-black text-[14px] uppercase tracking-[0.3em] overflow-hidden transition-all duration-500 hover:scale-105 hover:-translate-y-1 shadow-[0_30px_60px_-15px_rgba(255,255,255,0.2)]">
            <span className="relative z-10 group-hover:text-black transition-colors">Start Building</span>
            <div className="absolute inset-0 bg-gradient-to-br from-honey-gold to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </Link>
          <Link href="/login" className="px-16 py-6 rounded-[32px] bg-white/5 border border-white/10 font-black text-[14px] uppercase tracking-[0.3em] hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:-translate-y-1 border-white/5 backdrop-blur-3xl">
            Explore Vault
          </Link>
        </div>

        {/* Dynamic Preview Window */}
        <div className="mt-48 w-full max-w-7xl relative group animate-in fade-in perspective-reveal duration-1500 delay-1200 cursor-none">
          <div className="absolute inset-x-0 -top-20 bottom-20 bg-honey-gold/30 blur-[160px] rounded-full opacity-10 group-hover:opacity-30 transition-opacity duration-1000" />

          <div className="relative rounded-[56px] border border-white/10 bg-[#0B0F19]/60 overflow-hidden aspect-[21/9] shadow-2xl backdrop-blur-md transition-all duration-700 group-hover:border-honey-gold/20 group-hover:scale-[1.01]">

            {/* Mock Dashboard Overlay */}
            <div className="p-12 h-full flex flex-col">
              {/* Window Header */}
              <div className="flex justify-between items-center mb-12 opacity-80">
                <div className="flex gap-4">
                  <div className="h-3 w-3 rounded-full bg-red-400/50" />
                  <div className="h-3 w-3 rounded-full bg-amber-400/50" />
                  <div className="h-3 w-3 rounded-full bg-green-400/50" />
                </div>
                <div className="px-6 py-2 rounded-xl bg-white/5 border border-white/5 text-[8px] font-black uppercase tracking-[0.4em] text-gray-500">
                  Hive Intelligence Terminal v5.0.2
                </div>
                <div className="h-4 w-4 rounded-md border border-white/10" />
              </div>

              {/* Top Metrics Row */}
              <div className="grid grid-cols-4 gap-8 mb-12">
                {[
                  { label: "Net Assets", value: "₹42.8M", color: "honey-gold" },
                  { label: "Liquid Flow", value: "₹1.4M", color: "blue-400" },
                  { label: "Hive Growth", value: "+12.4%", color: "green-400" },
                  { label: "Risk Index", value: "Low", color: "purple-400" }
                ].map((m, i) => (
                  <div key={i} className="group/metric p-6 rounded-[32px] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-all cursor-default">
                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-600 mb-2">{m.label}</p>
                    <p className={`text-xl font-black italic text-${m.color}`}>{m.value}</p>
                    <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full bg-${m.color}/40 w-[60%] animate-pulse`} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Main Content Area */}
              <div className="grid grid-cols-12 gap-8 flex-1">
                {/* Large Chart Area */}
                <div className="col-span-8 rounded-[40px] bg-white/[0.02] border border-white/[0.04] p-8 flex flex-col justify-between relative overflow-hidden group/chart">
                  <div className="flex justify-between items-start relative z-10">
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-widest text-white italic">Wealth Projection</h4>
                      <p className="text-[10px] font-bold text-gray-600 mt-1">Stochastic Modeling • 12 Months</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black italic text-honey-gold">₹84.2M</p>
                      <p className="text-[9px] font-bold text-green-400 uppercase tracking-widest">Expected Yield</p>
                    </div>
                  </div>

                  {/* Mock Chart Lines */}
                  <div className="h-32 flex items-end gap-2 relative transition-all duration-700 group-hover/chart:translate-y-[-5px]">
                    {[40, 60, 45, 70, 55, 90, 80, 100, 85, 110, 95, 120].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-honey-gold/20 to-honey-gold/40 transition-all duration-1000" style={{ height: `${h}%`, transitionDelay: `${i * 50}ms` }} />
                    ))}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-honey-gold/[0.02] to-transparent pointer-events-none" />
                </div>

                {/* Status Column */}
                <div className="col-span-4 space-y-6">
                  <div className="p-8 rounded-[40px] bg-white/[0.02] border border-honey-gold/10 flex flex-col justify-center h-full relative group/status">
                    <div className="absolute inset-0 bg-honey-gold/[0.02] opacity-0 group-hover/status:opacity-100 transition-opacity rounded-[40px]" />
                    <div className="relative z-10 space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-2xl bg-honey-gold text-black flex items-center justify-center text-xl font-black italic shadow-lg shadow-honey-gold/20">A</div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-white">Status: Active</p>
                          <p className="text-[9px] font-bold text-gray-600">Hive Synced</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-gray-500">
                          <span>Verification</span>
                          <span className="text-honey-gold">100%</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-honey-gold w-full shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Cursor Label */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-8 py-4 rounded-full bg-honey-gold text-black font-black text-[12px] uppercase tracking-[0.4em] scale-0 group-hover:scale-100 transition-transform duration-500 shadow-2xl pointer-events-none z-50">
            Interactive Preview
          </div>
        </div>
      </main>





      {/* Footer */}
      <footer className="pt-48 pb-12 border-t border-white/5 text-center relative z-10">
        <div className="max-w-7xl mx-auto px-8 mb-24 flex flex-col items-center">
          <div className="h-16 w-16 mb-12 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-2xl">B</div>
          <div className="text-[12px] font-black uppercase tracking-[0.8em] text-gray-400 mb-8">Budget Bee Ecosystem</div>
          <div className="flex gap-12 mb-16">
            {["Workspace", "Governance", "Security", "Support"].map(item => (
              <Link key={item} href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-700 hover:text-white transition-all">{item}</Link>
            ))}
          </div>
        </div>
        <div className="text-[9px] font-black uppercase tracking-[0.5em] text-gray-800">
          Sovereign Financial Operating System . Enterprise Edition v5.0.2
        </div>
        <p className="mt-8 text-gray-700 text-[10px] font-bold uppercase tracking-widest">© 2026 Budget Bee Technologies. Secured Hive Workspace.</p>
      </footer>

      <style jsx global>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0) rotate(12deg); }
                    50% { transform: translateY(-20px) rotate(15deg); }
                }
                @keyframes float-delayed {
                    0%, 100% { transform: translateY(0) rotate(-45deg); }
                    50% { transform: translateY(30px) rotate(-40deg); }
                }
                .animate-float { animation: float 10s ease-in-out infinite; }
                .animate-float-delayed { animation: float-delayed 14s ease-in-out infinite; }
                
                ::-webkit-scrollbar { width: 4px; }
                ::-webkit-scrollbar-track { background: transparent; }
                ::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.05); border-radius: 10px; }
                ::-webkit-scrollbar-thumb:hover { background: rgba(250, 204, 21, 0.2); }
            `}</style>
    </div>
  );
};

export default LandingPage;
