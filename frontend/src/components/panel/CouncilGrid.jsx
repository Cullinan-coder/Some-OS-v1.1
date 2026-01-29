import React from 'react';
import AgentCard from './AgentCard';

const CouncilGrid = ({ agents, onAgentClick }) => {
    return (
        <div className="h-full p-6 bg-slate-950/50">
            <h2 className="text-slate-500 text-xs mb-4 tracking-[0.2em] uppercase font-bold border-b border-slate-800 pb-2 flex justify-between">
                <span>Active Council</span>
                <span className="text-emerald-500">System: Stable</span>
            </h2>

            <div className="grid grid-cols-3 auto-rows-fr gap-4 h-[calc(100%-3rem)] min-h-0">
                {agents.map((agent) => (
                    <div key={agent.id} className="h-full min-h-0">
                        <AgentCard
                            agent={agent}
                            onClick={() => onAgentClick(agent)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CouncilGrid;
