import React, { useState } from 'react';

const LeaderConsole = ({ mode, setMode }) => {
    const [messages, setMessages] = useState([
        { sender: 'oracle', text: 'Konsey hazır efendim. Son emriniz nedir?' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = async () => {
        if (!input.trim()) return;
        const userText = input;
        setMessages(prev => [...prev, { sender: 'user', text: userText }]);
        setInput('');

        try {
            const response = await fetch('http://localhost:8000/api/council/leader/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userText })
            });
            const data = await response.json();
            // Liderden gelen yanıtı ekle
            setMessages(prev => [...prev, { sender: 'oracle', text: data.response || "..." }]);

        } catch (error) {
            console.error("Leader API Error", error);
            setMessages(prev => [...prev, { sender: 'system', text: '⚠ CONNECTION LOST: Backend is offline.' }]);
        }
    };

    return (
        <div className="flex flex-col h-full bg-black/20 backdrop-blur-md">
            {/* HEADER */}
            <div className="h-16 border-b border-cyan-900/50 flex items-center justify-between px-6 bg-slate-900/80">
                <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]"></div>
                    <h1 className="text-xl font-bold tracking-widest text-cyan-100">ORACLE</h1>
                </div>

                {/* MODE SWITCH */}
                <button
                    onClick={() => setMode(mode === 'HUMAN' ? 'AUTO' : 'HUMAN')}
                    className={`px-4 py-1 rounded border text-xs font-bold transition-all ${mode === 'AUTO'
                        ? 'border-red-500 bg-red-500/10 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                        : 'border-emerald-500 bg-emerald-500/10 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                        }`}
                >
                    {mode === 'AUTO' ? '⚡ GOD MODE' : '🛡️ HUMAN GATED'}
                </button>
            </div>

            {/* CHAT AREA */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-slate-700">
                {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-4 rounded-lg border ${msg.sender === 'user'
                            ? 'bg-slate-800 border-slate-600 text-slate-200 rounded-br-none'
                            : 'bg-cyan-950/30 border-cyan-800 text-cyan-100 rounded-bl-none shadow-[0_0_10px_rgba(8,145,178,0.1)]'
                            }`}>
                            <p className="text-sm">{msg.text}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* INPUT AREA */}
            <div className="h-20 border-t border-slate-800 p-4 bg-slate-900/50">
                <div className="flex gap-2 h-full">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        className="flex-1 bg-slate-950 border border-slate-700 rounded px-4 focus:outline-none focus:border-cyan-500 text-sm transition-colors"
                        placeholder="Emir verin..."
                    />
                    <button
                        onClick={handleSend}
                        className="px-6 bg-cyan-900/20 border border-cyan-800 text-cyan-400 hover:bg-cyan-900/40 transition-colors uppercase text-xs font-bold tracking-wider"
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LeaderConsole;
