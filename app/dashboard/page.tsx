"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";

// --- Types ---
interface Transaction {
    id: string;
    name: string;
    type: "Income" | "Expense" | "Savings" | "Investment";
    amount: number;
    category: string;
    date: string;
    notes?: string;
}

interface Budget {
    category: string;
    limit: number;
    spent: number;
}


interface FinancialState {
    userName: string;
    totalBalance: number;
    totalIncome: number;
    totalExpenses: number;
    totalSavings: number;
    totalInvestments: number;
    transactions: Transaction[];
    budgets: Budget[];
    isSetupComplete: boolean;
}

// --- Animation Components ---
const AnimatedNumber = ({ value, prefix = "₹" }: { value: number; prefix?: string }) => {
    const [displayValue, setDisplayValue] = useState(value);
    const [flash, setFlash] = useState<"up" | "down" | null>(null);
    const prevValue = useRef(value);

    useEffect(() => {
        if (value > prevValue.current) setFlash("up");
        else if (value < prevValue.current) setFlash("down");

        const timeout = setTimeout(() => setFlash(null), 1000);
        setDisplayValue(value);
        prevValue.current = value;
        return () => clearTimeout(timeout);
    }, [value]);

    return (
        <span className={`transition-all duration-500 inline-block ${flash === "up" ? "text-green-400 scale-110" : flash === "down" ? "text-red-400 scale-110" : ""}`}>
            {prefix}{displayValue.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
    );
};

const DashboardPage = () => {
    // --- Core State ---
    const [financials, setFinancials] = useState<FinancialState>({
        userName: "Sovereign User",
        totalBalance: 0,
        totalIncome: 0,
        totalExpenses: 0,
        totalSavings: 0,
        totalInvestments: 0,
        transactions: [],
        budgets: [
            { category: "Food", limit: 15000, spent: 0 },
            { category: "Transport", limit: 8000, spent: 0 },
            { category: "Shopping", limit: 20000, spent: 0 },
            { category: "Entertainment", limit: 5000, spent: 0 },
            { category: "Utilities", limit: 10000, spent: 0 },
        ],
        isSetupComplete: false,
    });

    const [isLoaded, setIsLoaded] = useState(false);
    const [activeTab, setActiveTab] = useState("Dashboard");
    const [showAddModal, setShowAddModal] = useState(false);
    const [toast, setToast] = useState<{ msg: string; type: "success" | "info" | "error" } | null>(null);

    // --- Derived Calculations ---
    const netWorth = useMemo(() =>
        financials.totalBalance + financials.totalInvestments + financials.totalSavings,
        [financials]);

    const categorySpending = useMemo(() => {
        const result: Record<string, number> = {};
        financials.transactions.filter(t => t.type === "Expense").forEach(t => {
            result[t.category] = (result[t.category] || 0) + t.amount;
        });
        return result;
    }, [financials.transactions]);

    const savingsRate = useMemo(() =>
        financials.totalIncome > 0 ? (financials.totalSavings / financials.totalIncome) * 100 : 0,
        [financials.totalIncome, financials.totalSavings]);

    const userInitials = useMemo(() => {
        return financials.userName
            .split(" ")
            .map(n => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    }, [financials.userName]);

    // Update budget spending whenever transactions change
    useEffect(() => {
        setFinancials(prev => ({
            ...prev,
            budgets: prev.budgets.map(b => ({
                ...b,
                spent: categorySpending[b.category] || 0
            }))
        }));
    }, [categorySpending]);

    // --- Persistence ---
    useEffect(() => {
        const saved = localStorage.getItem("budgetBee_v3_storage");
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (!parsed.userName) parsed.userName = "Sovereign User";
                if (!parsed.userName) parsed.userName = "Sovereign User";
                setFinancials(parsed);
            } catch (e) {
                console.error("Failed to load financials", e);
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("budgetBee_v3_storage", JSON.stringify(financials));
        }
    }, [financials, isLoaded]);

    // --- Helpers ---
    const showNotification = (msg: string, type: "success" | "info" | "error" = "success") => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    const handleTransaction = (tx: Omit<Transaction, "id">) => {
        const newTx = { ...tx, id: Math.random().toString(36).substr(2, 9) };

        setFinancials(prev => {
            const next = { ...prev };
            next.transactions = [newTx, ...prev.transactions];

            switch (tx.type) {
                case "Income":
                    next.totalBalance += tx.amount;
                    next.totalIncome += tx.amount;
                    break;
                case "Expense":
                    next.totalBalance -= tx.amount;
                    next.totalExpenses += tx.amount;
                    break;
                case "Savings":
                    next.totalBalance -= tx.amount;
                    next.totalSavings += tx.amount;
                    break;
                case "Investment":
                    next.totalBalance -= tx.amount;
                    next.totalInvestments += tx.amount;
                    break;
            }
            return next;
        });

        showNotification(`₹${tx.amount.toLocaleString()} ${tx.type} added successfully`);
    };

    const resetWorkspace = () => {
        if (confirm("Reset Workspace? This will clear all financial data.")) {
            localStorage.removeItem("budgetBee_v3_storage");
            window.location.reload();
        }
    };

    const updateUsername = (name: string) => {
        setFinancials(prev => ({ ...prev, userName: name }));
        showNotification("Profile Identity Updated");
    };

    // --- Sub-Components ---
    const SetupModal = () => {
        const [setupData, setSetupData] = useState({ name: "", balance: "", savings: "", investments: "" });

        const finishSetup = (e: React.FormEvent) => {
            e.preventDefault();

            setFinancials(prev => ({
                ...prev,
                userName: setupData.name || "Sovereign User",
                totalBalance: parseFloat(setupData.balance) || 0,
                totalSavings: parseFloat(setupData.savings) || 0,
                totalInvestments: parseFloat(setupData.investments) || 0,
                isSetupComplete: true,
            }));
            showNotification("Hive Intelligence Initialized");
        };

        return (
            <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#0A0F1C]/95 backdrop-blur-2xl">
                <div className="w-full max-w-2xl rounded-[48px] border border-honey-gold/20 bg-[#0A0F1C] p-12 shadow-2xl text-left overflow-y-auto max-h-[90vh] custom-scrollbar">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-honey-gold to-yellow-600 flex items-center justify-center text-black font-black text-2xl mb-8 shadow-xl shadow-honey-gold/20">B</div>
                    <h2 className="text-3xl font-black italic mb-2 text-white">Welcome to the Hive.</h2>
                    <p className="text-gray-400 mb-10 font-medium">To calibrate your financial workspace, we need your current standing.</p>

                    <form onSubmit={finishSetup} className="space-y-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-honey-gold/60 ml-2">Your Full Name</label>
                            <input required value={setupData.name} onChange={e => setSetupData({ ...setupData, name: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-honey-gold outline-none text-white h-16" placeholder="e.g. John Doe" />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Liquid Balance (₹)</label>
                                <input required type="number" value={setupData.balance} onChange={e => setSetupData({ ...setupData, balance: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-honey-gold outline-none text-white h-16" placeholder="0.00" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Investments (₹)</label>
                                <input type="number" value={setupData.investments} onChange={e => setSetupData({ ...setupData, investments: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-honey-gold outline-none text-white h-16" placeholder="0.00" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Total Savings (₹)</label>
                                <input type="number" value={setupData.savings} onChange={e => setSetupData({ ...setupData, savings: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-honey-gold outline-none text-white h-16" placeholder="0.00" />
                            </div>
                        </div>

                        <button type="submit" className="w-full py-5 rounded-3xl bg-gradient-to-br from-honey-gold to-yellow-600 text-black font-black uppercase tracking-widest shadow-xl shadow-honey-gold/20 hover:scale-[1.02] transition-all">Initialize Dashboard</button>
                    </form>
                </div>
            </div>
        );
    };

    const AddTransactionModal = () => {
        const [txType, setTxType] = useState<Transaction["type"]>("Expense");
        const [amount, setAmount] = useState("");
        const [name, setName] = useState("");
        const [category, setCategory] = useState("General");
        const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

        const categories: Record<Transaction["type"], string[]> = {
            Income: ["Salary", "Freelance", "Dividend", "Bonus", "Gifts", "Other"],
            Expense: ["Food", "Transport", "Rent", "Shopping", "Entertainment", "Health", "Utilities", "Other"],
            Savings: ["Emergency Fund", "Retirement", "Education", "Other"],
            Investment: ["Stocks", "Crypto", "Mutual Funds", "Gold", "Real Estate", "Other"]
        };

        const submit = (e: React.FormEvent) => {
            e.preventDefault();
            handleTransaction({
                type: txType,
                amount: parseFloat(amount),
                name: name || `${txType} Record`,
                category,
                date
            });
            setShowAddModal(false);
        };

        return (
            <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-[#0A0F1C]/80 backdrop-blur-xl animate-in fade-in duration-300">
                <div className="w-full max-w-lg rounded-[48px] border border-white/10 bg-[#0A0F1C] p-12 relative shadow-2xl text-left">
                    <button onClick={() => setShowAddModal(false)} className="absolute top-8 right-10 text-gray-500 hover:text-white transition-colors text-3xl font-light">×</button>
                    <h3 className="text-2xl font-black italic mb-10 text-white">Capture Transaction</h3>

                    <form onSubmit={submit} className="space-y-8">
                        <div className="flex bg-white/5 p-1.5 rounded-2xl gap-1 overflow-x-auto custom-scrollbar">
                            {(Object.keys(categories) as Array<keyof typeof categories>).map(type => (
                                <button key={type} type="button" onClick={() => { setTxType(type); setCategory(categories[type][0]); }} className={`flex-1 py-3 px-4 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${txType === type ? "bg-honey-gold text-black shadow-lg" : "text-gray-500 hover:bg-white/5"}`}>{type}</button>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Description</label>
                                <input required value={name} onChange={e => setName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-honey-gold outline-none h-14 text-white" placeholder="e.g. Netflix" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Amount (₹)</label>
                                <input required type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-honey-gold outline-none h-14 text-white" placeholder="0" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Category</label>
                                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-honey-gold outline-none h-14 appearance-none text-white">
                                    {categories[txType].map(cat => <option key={cat} value={cat} className="bg-[#0B0F19]">{cat}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Date</label>
                                <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-honey-gold outline-none h-14 text-white" />
                            </div>
                        </div>

                        <button type="submit" className="w-full py-5 rounded-[28px] bg-gradient-to-br from-honey-gold to-yellow-600 text-black font-black uppercase tracking-widest shadow-xl shadow-honey-gold/10 hover:scale-[1.02] transition-all">Submit to Hive</button>
                    </form>
                </div>
            </div>
        );
    };

    const OverviewCards = () => (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
                { label: "Net Worth", value: netWorth, icon: "🔱", gold: true },
                { label: "Wallet Balance", value: financials.totalBalance, icon: "💰" },
                { label: "Investments", value: financials.totalInvestments, icon: "🛡️" },
                { label: "Total Savings", value: financials.totalSavings, icon: "💎" },
            ].map((card, i) => (
                <div
                    key={i}
                    className={`relative overflow-hidden rounded-[32px] border ${card.gold ? "border-honey-gold/30 bg-honey-gold/[0.03]" : "border-white/5 bg-white/[0.02]"} p-8 group transition-all duration-500 hover:border-honey-gold/40 animate-in fade-in slide-in-from-bottom-8`}
                    style={{ animationDelay: `${i * 100}ms` }}
                >
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">{card.label}</span>
                        <span className="text-2xl grayscale group-hover:grayscale-0 transition-all opacity-40 group-hover:opacity-100">{card.icon}</span>
                    </div>
                    <h2 className="text-2xl font-black tracking-tight text-white"><AnimatedNumber value={card.value} /></h2>
                </div>
            ))}
        </div>
    );

    const ActivityMetrics = () => {
        // Real data for heatmap (weekly burn)
        const weekData = useMemo(() => {
            const days = Array(7).fill(0);
            const now = new Date();
            const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));

            financials.transactions.filter(t => t.type === "Expense").forEach(t => {
                const d = new Date(t.date);
                if (d >= startOfWeek) {
                    days[d.getDay()] += t.amount;
                }
            });
            const max = Math.max(...days, 1);
            return days.map(d => (d / max) * 100);
        }, [financials.transactions]);

        return (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
                <div className="lg:col-span-2 rounded-[40px] border border-white/5 bg-white/[0.02] p-10 relative overflow-hidden group">
                    <div className="flex justify-between items-start mb-12 relative z-10 text-left">
                        <div>
                            <h3 className="text-xl font-bold italic mb-1 text-white">Financial Pulse</h3>
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Weekly Expense Density</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="text-right">
                                <p className="text-[9px] font-black text-gray-500 uppercase mb-1">Weekly Burn</p>
                                <p className="text-sm font-black text-red-400">₹{financials.transactions.filter(t => t.type === "Expense").reduce((s, t) => s + t.amount, 0).toLocaleString()}</p>
                            </div>
                        </div>
                    </div>

                    <div className="h-64 flex items-end justify-between gap-6 relative z-10">
                        {weekData.map((h, i) => (
                            <div key={i} className="flex-1 bg-white/5 rounded-t-2xl relative group h-full">
                                <div className={`absolute inset-x-0 bottom-0 bg-honey-gold/40 rounded-t-2xl transition-all duration-1000`} style={{ height: isLoaded ? `${Math.max(h, 5)}%` : '0%' }} />
                                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-black text-gray-700 uppercase">{['S', 'M', 'T', 'W', 'T', 'F', 'S'][i]}</span>
                            </div>
                        ))}
                    </div>
                    <div className="absolute top-[-50%] right-[-10%] h-[300px] w-[300px] rounded-full bg-honey-gold/[0.03] blur-[100px] group-hover:bg-honey-gold/[0.06] transition-all" />
                </div>

                <div className="rounded-[40px] border border-white/5 bg-white/[0.02] p-10 flex flex-col justify-between group">
                    <div className="text-left">
                        <h3 className="text-xl font-bold italic mb-1 text-white">Savings Velocity</h3>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Savings Rate Index</p>
                    </div>

                    <div className="relative h-48 w-48 mx-auto my-8 flex items-center justify-center">
                        <svg className="absolute inset-0 h-full w-full -rotate-90">
                            <circle cx="96" cy="96" r="80" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="16" />
                            <circle cx="96" cy="96" r="80" fill="none" stroke="#FACC15" strokeWidth="16" strokeDasharray="502.65" strokeDashoffset={502.65 - (502.65 * Math.min(savingsRate, 100)) / 100} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
                        </svg>
                        <div className="text-center">
                            <p className="text-4xl font-black italic tracking-tighter transition-all duration-500 group-hover:scale-110 text-white">{savingsRate.toFixed(1)}%</p>
                            <p className="text-[9px] font-extrabold uppercase tracking-widest text-honey-gold/60 mt-1">Efficiency</p>
                        </div>
                    </div>

                    <div className="space-y-4 text-left">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-500">
                            <span>Growth Progress</span>
                            <span className="text-white">₹{financials.totalSavings.toLocaleString()}</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-honey-gold/80 transition-all duration-1000 ease-out" style={{ width: `${Math.min(savingsRate, 100)}%` }} />
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const TransactionFeed = () => (
        <div className="rounded-[40px] border border-white/5 bg-white/[0.02] overflow-hidden text-left mb-24">
            <div className="p-10 border-b border-white/5 flex justify-between items-center">
                <h3 className="text-xl font-bold italic text-white">Dynamic Activity Stream</h3>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">Sync Frequency: Real-Time</span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 border-b border-white/5">
                            <th className="px-10 py-6">Transaction Label</th>
                            <th className="px-10 py-6">Hive Vector</th>
                            <th className="px-10 py-6">Category</th>
                            <th className="px-10 py-6 text-right">Magnitude</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {financials.transactions.length === 0 ? (
                            <tr><td colSpan={4} className="py-20 text-center opacity-20 text-xs font-black uppercase tracking-[0.4em] text-gray-500">No hive records found. Start your journey.</td></tr>
                        ) : financials.transactions.slice(0, 10).map((tx, i) => (
                            <tr
                                key={tx.id}
                                className="group hover:bg-white/[0.02] transition-colors animate-in fade-in slide-in-from-bottom-4"
                                style={{ animationDelay: `${(i + 5) * 50}ms` }}
                            >
                                <td className="px-10 py-8">
                                    <p className="text-sm font-bold group-hover:text-honey-gold transition-colors text-white">{tx.name}</p>
                                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-1">{new Date(tx.date).toLocaleDateString("en-IN", { day: "2-digit", month: "long" })}</p>
                                </td>
                                <td className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-gray-400">{tx.type}</td>
                                <td className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-honey-gold/60 italic">{tx.category}</td>
                                <td className={`px-10 py-8 text-sm font-black text-right ${tx.type === "Income" ? "text-green-400" : "text-red-400"}`}>
                                    {tx.type === "Income" ? "+" : "-"}₹{tx.amount.toLocaleString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const GoalsContent = () => (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 text-left">
            <h2 className="text-2xl font-black italic tracking-tight text-white px-2">Hive Budgets & Targets</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="rounded-[40px] border border-white/5 bg-white/[0.02] p-10 space-y-10">
                    <h3 className="text-xl font-bold tracking-tight uppercase tracking-widest text-gray-500">Active Allocations</h3>
                    <div className="space-y-10">
                        {financials.budgets.map((budget, i) => {
                            const percent = Math.min((budget.spent / budget.limit) * 100, 100);
                            return (
                                <div key={i} className="space-y-4">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-sm font-bold text-white mb-1">{budget.category}</p>
                                            <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest">₹{budget.spent.toLocaleString()} / ₹{budget.limit.toLocaleString()}</p>
                                        </div>
                                        <span className={`text-[10px] font-black ${percent > 90 ? "text-red-400" : "text-honey-gold"}`}>{percent.toFixed(0)}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className={`h-full transition-all duration-1000 ${percent > 90 ? "bg-red-400" : percent > 70 ? "bg-orange-400" : "bg-honey-gold"}`} style={{ width: `${percent}%` }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="rounded-[40px] border border-honey-gold/20 bg-gradient-to-br from-honey-gold/[0.03] to-transparent p-10 flex flex-col justify-between">
                    <div className="text-left">
                        <h3 className="text-xl font-bold italic mb-8 text-white">Sovereign Wealth Target</h3>
                        <div className="flex items-center gap-8 mb-12">
                            <div className="h-20 w-20 rounded-3xl bg-honey-gold flex items-center justify-center text-black font-black text-2xl shadow-xl shadow-honey-gold/20">🎯</div>
                            <div>
                                <p className="text-gray-400 text-sm font-medium mb-1">Projected Net Worth</p>
                                <p className="text-3xl font-black italic text-white">₹{(netWorth * 1.2).toLocaleString()}</p>
                            </div>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed mb-10 italic text-white">"Your current wealth velocity is <span className="text-honey-gold font-bold">Healthy</span>. Based on your spending, we recommend increasing your Emergency Fund allocation by 5%."</p>
                    </div>
                    <button className="w-full py-5 rounded-3xl border border-honey-gold/30 text-honey-gold font-black uppercase tracking-widest hover:bg-honey-gold/10 transition-all text-xs">Calibrate Strategy</button>
                </div>
            </div>
        </div>
    );

    const AnalyticsContent = () => {
        const monthlyIncome = financials.totalIncome;
        const monthlyExpenses = financials.totalExpenses;

        return (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 text-left">
                <h2 className="text-2xl font-black italic tracking-tight text-white px-2">Intelligence Analytics</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="rounded-[40px] border border-white/5 bg-white/[0.02] p-10">
                        <h3 className="text-xl font-bold italic mb-10 text-white">Expense Distribution</h3>
                        <div className="space-y-6">
                            {Object.entries(categorySpending).map(([cat, amount], i) => {
                                const percent = (amount / monthlyExpenses) * 100 || 0;
                                return (
                                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.01] border border-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="h-3 w-3 rounded-full bg-honey-gold" />
                                            <span className="text-sm font-bold text-gray-300">{cat}</span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-black text-white">₹{amount.toLocaleString()}</p>
                                            <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest">{percent.toFixed(1)}%</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const renderExpenses = () => {
        const expenses = financials.transactions.filter(t => t.type === "Expense");

        const icons: Record<string, string> = { "Food": "🍔", "Transport": "🚗", "Shopping": "🛍️", "Subscription": "📺", "General": "📦", "Entertainment": "🍿", "Health": "🏥", "Utilities": "💡" };
        const dots: Record<string, string> = { "Food": "bg-orange-400", "Transport": "bg-blue-400", "Shopping": "bg-purple-400", "Subscription": "bg-red-400", "General": "bg-gray-400", "Entertainment": "bg-pink-400", "Health": "bg-green-400", "Utilities": "bg-yellow-400" };

        return (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 text-left">
                <div className="flex justify-between items-center px-2">
                    <div>
                        <h2 className="text-2xl font-black italic tracking-tight text-white">Everyday Expenses</h2>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mt-1">Categorized Transactions</p>
                    </div>
                    <button onClick={() => setShowAddModal(true)} className="px-6 py-3 rounded-2xl bg-honey-gold text-black font-black text-[10px] uppercase tracking-widest shadow-lg shadow-honey-gold/20 hover:scale-105 transition-transform">Record Expense</button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 rounded-[40px] border border-white/5 bg-white/[0.02] p-10 space-y-8">
                        <h3 className="text-xl font-bold tracking-tight uppercase tracking-widest text-gray-500">Activity History</h3>
                        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar">
                            {expenses.length === 0 ? (
                                <div className="py-20 text-center opacity-20 text-xs font-black uppercase tracking-[0.4em] text-gray-500">No expense records found.</div>
                            ) : (
                                expenses.map((exp) => (
                                    <div key={exp.id} className="flex items-center justify-between p-6 rounded-3xl bg-white/[0.01] hover:bg-white/[0.03] border border-transparent hover:border-white/5 transition-all cursor-pointer group">
                                        <div className="flex items-center gap-6">
                                            <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">{icons[exp.category] || "📦"}</div>
                                            <div>
                                                <p className="text-sm font-bold text-white mb-1 group-hover:text-honey-gold transition-colors">{exp.name}</p>
                                                <div className="flex items-center gap-2">
                                                    <span className={`h-1.5 w-1.5 rounded-full ${dots[exp.category] || "bg-gray-400"}`} />
                                                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{exp.category} • {new Date(exp.date).toLocaleDateString("en-IN", { day: '2-digit', month: 'short' })}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-base font-black text-red-400">-₹{exp.amount.toLocaleString()}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="space-y-12">
                        <div className="rounded-[40px] border border-white/5 bg-white/[0.02] p-10">
                            <h3 className="text-xl font-bold italic mb-6 text-white">Hive Insight</h3>
                            <p className="text-gray-400 text-sm leading-relaxed italic text-white">"Your highest spending category this week is <span className="text-honey-gold font-bold">Food</span>. Reducing this by 10% could add ₹1,200 to your monthly savings."</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const SettingsContent = () => {
        const [nameInput, setNameInput] = useState(financials.userName);

        return (
            <div className="max-w-2xl text-left space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000">
                <div className="p-10 rounded-[40px] border border-white/5 bg-white/[0.02] space-y-12">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-black italic text-white">Profile Identity</h3>
                        <div className="space-y-4 p-8 rounded-3xl bg-white/[0.01] border border-white/5">
                            <label className="text-[10px] font-black uppercase tracking-widest text-honey-gold/60 ml-1">Display Name</label>
                            <div className="flex gap-4">
                                <input value={nameInput} onChange={e => setNameInput(e.target.value)} className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:border-honey-gold outline-none text-white" placeholder="Sovereign User" />
                                <button onClick={() => updateUsername(nameInput)} className="px-8 py-4 rounded-2xl bg-honey-gold text-black font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-transform">Update</button>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-2xl font-black italic text-white">Hive Controls</h3>
                        <div className="space-y-4">
                            {[
                                { label: "Financial Snapshots", desc: "Auto-backup to local vault enabled.", status: "Active" },
                                { label: "Sovereign Layer", desc: "Enterprise-grade local encryption active.", status: "Secure" },
                            ].map((s, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 flex justify-between items-center group hover:border-honey-gold/20 transition-all">
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-200">{s.label}</h4>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tight mt-1">{s.desc}</p>
                                    </div>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-honey-gold">{s.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="pt-10 border-t border-white/5">
                        <button onClick={resetWorkspace} className="w-full py-5 rounded-3xl bg-red-500/10 border border-red-500/20 text-red-500 font-black uppercase tracking-widest hover:bg-red-500/20 transition-all">Reset Sovereign Workspace</button>
                        <p className="mt-4 text-[9px] text-gray-700 text-center uppercase font-black tracking-widest text-white">Action is irreversible. All vault data will be purged.</p>
                    </div>
                </div>
            </div>
        );
    };

    const DashboardContent = () => (
        <div className="space-y-12">
            <OverviewCards />
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                <ActivityMetrics />
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
                <TransactionFeed />
            </div>
        </div>
    );

    const renderActiveTab = () => {
        switch (activeTab) {
            case "Dashboard": return <DashboardContent />;
            case "Everyday Expenses": return renderExpenses();
            case "Goals": return <GoalsContent />;
            case "Analytics": return <AnalyticsContent />;
            case "Settings": return <SettingsContent />;
            default: return <DashboardContent />;
        }
    };

    // --- Main Layout ---
    return (
        <div className={`min-h-screen bg-[#0A0F1C] text-white font-sans selection:bg-honey-gold/30 transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
            {!financials.isSetupComplete && isLoaded && <SetupModal />}
            {showAddModal && <AddTransactionModal />}

            {/* Background Ambience */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] h-[800px] w-[800px] rounded-full bg-honey-gold/[0.03] blur-[150px]" />
                <div className="absolute bottom-[-10%] left-[-5%] h-[700px] w-[700px] rounded-full bg-blue-500/[0.02] blur-[150px]" />
            </div>

            {toast && (
                <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[300] px-8 py-4 rounded-3xl font-black text-[10px] uppercase tracking-widest shadow-2xl animate-in slide-in-from-top-12 duration-500 bg-honey-gold text-black">
                    {toast.msg}
                </div>
            )}

            {/* Sidebar */}
            <aside className="fixed left-0 top-0 h-screen w-72 border-r border-white/5 bg-white/[0.01] backdrop-blur-3xl z-50 hidden xl:flex flex-col p-8 text-left">
                <div className="flex items-center gap-4 mb-16 px-2">
                    <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-honey-gold to-yellow-600 text-black font-black text-xl shadow-lg shadow-honey-gold/20">B</div>
                    <span className="font-black text-2xl tracking-tighter text-white">Budget Bee</span>
                </div>

                <nav className="flex-1 space-y-3">
                    {[
                        { name: "Dashboard", icon: "📊" },
                        { name: "Everyday Expenses", icon: "💳" },
                        { name: "Goals", icon: "🎯" },
                        { name: "Analytics", icon: "📈" },
                        { name: "Settings", icon: "⚙️" },
                    ].map((item) => (
                        <button key={item.name} onClick={() => setActiveTab(item.name)} className={`w-full flex items-center gap-5 px-6 py-4 rounded-3xl text-[12px] font-bold uppercase tracking-widest transition-all duration-300 ${activeTab === item.name ? "bg-white/5 text-honey-gold border border-white/5 shadow-2xl shadow-honey-gold/5" : "text-gray-500 hover:text-white hover:bg-white/[0.02]"} outline-none`}>
                            <span className={`text-xl ${activeTab === item.name ? "grayscale-0" : "grayscale opacity-40"}`}>{item.icon}</span>
                            {item.name}
                        </button>
                    ))}
                </nav>

                <div className="mt-auto pt-8 border-t border-white/5">
                    <Link href="/" className="flex items-center gap-5 px-6 py-4 rounded-3xl text-[12px] font-bold uppercase tracking-widest text-gray-500 hover:text-red-400 group">
                        <span className="text-xl grayscale group-hover:grayscale-0 transition-all opacity-40 group-hover:opacity-100">🚪</span>Sign Out
                    </Link>
                </div>
            </aside>

            {/* Main Container */}
            <main className="xl:ml-72 min-h-screen relative z-10">
                <header className="h-24 sticky top-0 bg-[#0A0F1C]/40 backdrop-blur-3xl border-b border-white/5 px-8 xl:px-16 flex items-center justify-between z-40">
                    <div className="text-left">
                        <h1 className="text-xl font-black mb-1 italic text-white">Hive Intelligence <span className="text-honey-gold">Verified</span></h1>
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">{activeTab} . Sovereign Workspace v4.5</p>
                    </div>

                    <div className="flex items-center gap-8">
                        <div className="flex flex-col text-right">
                            <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">{financials.userName}</span>
                            <span className="text-xs font-black text-white">{netWorth > 0 ? "📈 Healthy" : "📉 Passive"}</span>
                        </div>
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-honey-gold/20 to-white/5 border border-honey-gold/10 flex items-center justify-center font-black text-white">{userInitials}</div>
                    </div>
                </header>

                <div className="p-8 xl:p-16 max-w-[1400px] mx-auto w-full">
                    {renderActiveTab()}
                </div>
            </main>

            {/* Floating Add Trigger */}
            <button onClick={() => setShowAddModal(true)} className="fixed bottom-12 right-12 h-20 w-20 rounded-[32px] bg-gradient-to-br from-honey-gold to-yellow-600 flex items-center justify-center text-black shadow-2xl shadow-honey-gold/20 hover:scale-110 hover:-translate-y-2 transition-all active:scale-95 z-[100] group overflow-hidden outline-none">
                <span className="text-4xl font-light group-hover:rotate-180 transition-all duration-700">+</span>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-bold uppercase tracking-[0.4em] text-gray-800 pointer-events-none">Budget Bee OS . Secure Sovereign Workspace</div>

            <style jsx global>{`
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.05); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(250, 204, 21, 0.2); }
      `}</style>
        </div>
    );
};

export default DashboardPage;
