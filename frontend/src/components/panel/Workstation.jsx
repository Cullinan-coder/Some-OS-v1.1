import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Play, Terminal as TermIcon, FileText } from 'lucide-react';
import rehypeRaw from 'rehype-raw';

const Workstation = ({ agent, initialLogs, onClose }) => {
    // LOG STATE (Initialized from parent memory)
    const [logs, setLogs] = useState(initialLogs || []);
    const bottomRef = useRef(null);

    // MOCK DATA for prompt (can be real later)
    const mockPrompt = `SYSTEM PROMPT: You are ${agent.name}, the ${agent.role}.\nYour task is to analyze the user request and generate a solution.\nCONSTRAINT: Use Python 3.10+ compatible code only.`;

    // SYNC LOCAL LOGS if parent updates (real-time stream)
    useEffect(() => {
        setLogs(initialLogs);
    }, [initialLogs]);

    // AUTO SCROLL
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    // MANUAL TRIGGER
    const handleForceRun = async () => {
        try {
            setLogs(prev => [...prev, '\n> [SYSTEM] Manual Trigger Initiated...']);
            await fetch(`http://localhost:8000/api/debug/visual/${agent.id}`);
        } catch (e) {
            setLogs(prev => [...prev, `\n> [ERROR] Trigger failed: ${e.message}`]);
        }
    };

    // OVERRIDE MSG
    const [overrideMsg, setOverrideMsg] = useState('');
    const handleOverride = async () => {
        if (!overrideMsg.trim()) return;
        const msg = overrideMsg;
        setOverrideMsg('');
        setLogs(prev => [...prev, `\n> [USER OVERRIDE] ${msg}`]);

        try {
            await fetch(`http://localhost:8000/api/council/agent/${agent.id}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: msg })
            });
        } catch (error) {
            setLogs(prev => [...prev, `\n> [ERROR] ${error.message}`]);
        }
    };

    // COMBINE LOGS FOR MARKDOWN
    // Clean up logs to look like a continuous terminal session
    const fullLogContent = logs.join('\n').replace(/Output generated:/g, '\n**Output generated:**\n');

    return (
        <div className="h-full flex flex-col bg-[#030712] absolute inset-0 z-20 animate-in fade-in zoom-in-95 duration-200">
            {/* HEADER */}
            <div className="h-14 border-b border-slate-900 flex items-center justify-between px-6 bg-slate-950/80 backdrop-blur">
                <div className="flex items-center gap-4">
                    <button onClick={onClose} className="text-slate-500 hover:text-cyan-400 transition-colors font-bold text-xs tracking-widest">
                        ← BACK
                    </button>
                    <div className="h-6 w-px bg-slate-800 mx-2"></div>
                    <div className="flex flex-col">
                        <h2 className="text-lg font-bold text-slate-100 tracking-widest leading-none">
                            {agent.name.toUpperCase()}
                        </h2>
                        <span className="text-cyan-600 text-[10px] font-bold uppercase tracking-[0.2em]">{agent.role}</span>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleForceRun}
                        className="flex items-center gap-2 px-3 py-1.5 bg-rose-950/30 border border-rose-900/50 text-rose-500 text-[10px] font-bold tracking-wider hover:bg-rose-900/50 hover:text-rose-400 transition-all rounded"
                        title="Force Run Agent (Debug)"
                    >
                        <Play size={12} fill="currentColor" /> FORCE RUN
                    </button>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-500 bg-emerald-950/20 px-3 py-1.5 rounded border border-emerald-900/50">
                        <span className="animate-pulse">●</span> LIVE
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT */}
            <div className="flex-1 flex overflow-hidden">

                {/* COLUMN 1: INFORMATION (25%) */}
                <div className="w-[25%] border-r border-slate-900 bg-slate-950/30 flex flex-col">
                    {/* PROMPT VIEWER */}
                    <div className="flex-1 p-4 border-b border-slate-900 overflow-hidden flex flex-col">
                        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                            <FileText size={12} /> System Prompt
                        </h3>
                        <div className="flex-1 bg-slate-950/50 border border-slate-900 p-3 rounded font-mono text-[10px] text-slate-400 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                            {mockPrompt}
                        </div>
                    </div>

                    {/* OVERRIDE INPUT */}
                    <div className="p-4 bg-rose-950/5">
                        <h3 className="text-[10px] font-bold text-rose-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                            ⚠ Override Channel
                        </h3>
                        <textarea
                            value={overrideMsg}
                            onChange={(e) => setOverrideMsg(e.target.value)}
                            className="w-full h-24 bg-slate-950 border border-slate-800 rounded p-3 text-xs text-rose-200 focus:outline-none focus:border-rose-500 placeholder-slate-700 resize-none font-mono"
                            placeholder="Inject command..."
                        />
                        <button
                            onClick={handleOverride}
                            className="w-full mt-2 bg-rose-900/20 border border-rose-800/50 text-rose-400 py-2 text-[10px] font-bold uppercase hover:bg-rose-900/40 transition-colors rounded"
                        >
                            Execute Override
                        </button>
                    </div>
                </div>

                {/* COLUMN 2: TERMINAL (75%) */}
                <div className="flex-1 bg-[#09090b] flex flex-col relative">
                    {/* TERMINAL HEADER */}
                    <div className="h-8 border-b border-slate-800 flex items-center px-4 bg-slate-900/50 justify-between">
                        <div className="flex items-center gap-2 text-slate-500 text-[10px]">
                            <TermIcon size={12} />
                            <span>/var/logs/{agent.id}.log</span>
                        </div>
                        <div className="flex gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                            <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                            <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                        </div>
                    </div>

                    {/* TERMINAL CONTENT */}
                    <div className="flex-1 overflow-y-auto p-6 font-mono text-sm leading-relaxed custom-scrollbar">
                        <ReactMarkdown
                            children={fullLogContent || "> Waiting for signal..."}
                            rehypePlugins={[rehypeRaw]}
                            components={{
                                code({ node, inline, className, children, ...props }) {
                                    const match = /language-(\w+)/.exec(className || '')
                                    return !inline && match ? (
                                        <SyntaxHighlighter
                                            children={String(children).replace(/\n$/, '')}
                                            style={atomDark}
                                            language={match[1]}
                                            PreTag="div"
                                            customStyle={{ background: '#111', border: '1px solid #333', borderRadius: '4px', fontSize: '12px' }}
                                            {...props}
                                        />
                                    ) : (
                                        <code className={`${className} bg-slate-800/50 px-1 py-0.5 rounded text-cyan-300`} {...props}>
                                            {children}
                                        </code>
                                    )
                                },
                                p: ({ node, ...props }) => <p className="mb-2 text-slate-300" {...props} />,
                                strong: ({ node, ...props }) => <span className="text-cyan-400 font-bold" {...props} />
                            }}
                        />
                        <div ref={bottomRef} className="h-4" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Workstation;
