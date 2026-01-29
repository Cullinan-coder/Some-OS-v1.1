import React, { useState } from 'react';
import { LayoutGrid, FileCode, Search, Settings, Activity, Terminal } from 'lucide-react';

const MainLayout = ({ children, activeTab, onTabChange, isConnected }) => {

    const NAV_ITEMS = [
        { id: 'council', icon: LayoutGrid, label: 'COUNCIL' },
        { id: 'files', icon: FileCode, label: 'FILES' },
        { id: 'browser', icon: Search, label: 'BROWSER' },
        { id: 'monitor', icon: Activity, label: 'MONITOR' },
        { id: 'terminal', icon: Terminal, label: 'TERMINAL' },
    ];

    return (
        <div className="flex h-screen w-screen bg-[#030712] text-slate-200 font-mono overflow-hidden">

            {/* GLOBAL SCANLINES */}
            <div className="pointer-events-none absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 z-50 mix-blend-overlay"></div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent z-40 opacity-20 animate-pulse"></div>

            {/* SIDEBAR (THE DOCK) */}
            <div className="w-20 border-r border-slate-900 bg-slate-950/50 backdrop-blur-xl flex flex-col items-center py-6 z-50">
                {/* BRAND LOGO */}
                <div className="w-10 h-10 mb-8 rounded-lg bg-cyan-950/30 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-xl shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                    S
                </div>

                {/* NAV ITEMS */}
                <div className="flex-1 flex flex-col gap-6 w-full px-2">
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeTab === item.id;
                        const Icon = item.icon;
                        return (
                            <button
                                key={item.id}
                                onClick={() => onTabChange(item.id)}
                                className={`
                                    group relative w-full aspect-square rounded-xl flex items-center justify-center transition-all duration-300
                                    ${isActive
                                        ? 'bg-cyan-950/40 text-cyan-400 border border-cyan-500/50 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
                                        : 'text-slate-600 hover:text-slate-200 hover:bg-slate-900'}
                                `}
                            >
                                <Icon size={24} strokeWidth={isActive ? 2 : 1.5} />

                                {/* TOOLTIP */}
                                <div className="absolute left-full ml-4 px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                                    {item.label}
                                </div>

                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-cyan-500 rounded-r-full shadow-[0_0_10px_#06b6d4]"></div>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* BOTTOM SETTINGS */}
                <button className="w-10 h-10 rounded-lg text-slate-600 hover:text-rose-400 hover:bg-rose-950/30 transition-colors flex items-center justify-center">
                    <Settings size={20} />
                </button>
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 flex flex-col relative z-10">
                {/* HEADER / STATUS BAR */}
                <div className="h-10 border-b border-slate-900 bg-slate-950/80 flex items-center justify-between px-6">
                    <div className="text-xs text-slate-500 tracking-widest flex items-center gap-2">
                        <span>SOME@OS</span>
                        <span className="text-slate-700">///</span>
                        <span className="text-cyan-600 uppercase font-bold">{activeTab} VIEW</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-2 text-[10px] font-bold py-1 px-3 rounded-full border ${isConnected ? 'border-emerald-900/50 bg-emerald-950/20 text-emerald-500' : 'border-rose-900/50 bg-rose-950/20 text-rose-500'}`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></div>
                            {isConnected ? 'ONLINE' : 'OFFLINE'}
                        </div>
                    </div>
                </div>

                {/* PAGE CONTENT */}
                <div className="flex-1 overflow-hidden relative">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default MainLayout;
