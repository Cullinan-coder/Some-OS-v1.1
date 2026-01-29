import React from 'react';

const AgentCard = ({ agent, onClick }) => {
    // Status Colors
    const statusColor = {
        idle: 'bg-slate-500',
        working: 'bg-emerald-500 shadow-[0_0_10px_#10b981]',
        waiting: 'bg-amber-500 shadow-[0_0_10px_#f59e0b]',
        error: 'bg-red-500 shadow-[0_0_10px_#ef4444]'
    }[agent.status] || 'bg-slate-500';

    const borderColor = {
        idle: 'border-slate-800 hover:border-slate-600',
        working: 'border-emerald-500/50 hover:border-emerald-500',
        waiting: 'border-amber-500/50 hover:border-amber-500',
        error: 'border-red-500/50 hover:border-red-500'
    }[agent.status];

    return (
        <div
            onClick={onClick}
            className={`
                relative flex flex-col justify-between p-4 h-full min-h-[160px]
                border ${borderColor} bg-slate-900/80 backdrop-blur-sm
                cursor-pointer transition-all duration-300 group
                hover:translate-y-[-2px] hover:shadow-lg overflow-hidden
            `}
        >
            {/* CORNER ACCENTS */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-current opacity-30 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-current opacity-30 group-hover:opacity-100 transition-opacity"></div>

            {/* HEADER */}
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors truncate max-w-[120px]">
                        {agent.name}
                    </h3>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">{agent.role}</p>
                </div>
                <div className={`w-1.5 h-1.5 rounded-full ${statusColor} transition-all`}></div>
            </div>

            {/* BODY: Terminal-like last action */}
            <div className="flex-1 font-mono text-[10px] overflow-hidden relative">
                <span className="text-slate-600 mr-2">{'>'}</span>
                <span className="text-slate-400 group-hover:text-slate-200 transition-colors line-clamp-4 break-words">
                    {agent.lastAction}
                </span>
                {/* Fade out effect at bottom */}
                <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
            </div>

            {/* FOOTER */}
            <div className="text-[9px] text-slate-700 mt-2 flex justify-between items-end border-t border-slate-800/50 pt-2">
                <span>ID: {agent.id.toUpperCase()}</span>
                <span className="uppercase tracking-widest">{agent.status === 'working' ? 'WORKING' : 'IDLE'}</span>
            </div>
        </div>
    );
};

export default AgentCard;
