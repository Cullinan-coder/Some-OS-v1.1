import React, { useState } from 'react';
import MainLayout from '../layout/MainLayout';
import LeaderConsole from './LeaderConsole';
import CouncilGrid from './CouncilGrid';
import Workstation from './Workstation';
import { useCouncilStream } from '../../hooks/useCouncilStream';

const DevPanel = () => {
    // LAYOUT STATE
    const [activeTab, setActiveTab] = useState('council');

    // STATE: 'AUTO' (God Mode) or 'HUMAN' (Approval Mode)
    const [mode, setMode] = useState('HUMAN');

    // STATE: Selected Agent for Workstation view (null = Grid View)
    const [selectedAgent, setSelectedAgent] = useState(null);

    // MOCK DATA: 9 Agents
    const [agents, setAgents] = useState([
        { id: 'atlas', name: 'Atlas', role: 'Product Owner', status: 'idle', lastAction: 'Ready for analysis' },
        { id: 'hephaestus', name: 'Hephaestus', role: 'Architect', status: 'idle', lastAction: 'System stable' },
        { id: 'vinci', name: 'Vinci', role: 'UX/UI Design', status: 'idle', lastAction: 'Waiting for tasks' },
        { id: 'neo', name: 'Neo', role: 'Full-Stack Dev', status: 'idle', lastAction: 'Ready to code' },
        { id: 'pythia', name: 'Pythia', role: 'Data Scientist', status: 'idle', lastAction: 'DB Connected' },
        { id: 'lyra', name: 'Lyra', role: 'Marketing', status: 'idle', lastAction: 'Market ready' },
        { id: 'hermes', name: 'Hermes', role: 'DevOps', status: 'idle', lastAction: 'Docker ready' },
        { id: 'argus', name: 'Argus', role: 'Risk & QA', status: 'idle', lastAction: 'All systems green' },
        { id: 'scribe', name: 'Scribe', role: 'Content', status: 'idle', lastAction: 'Docs updated' },
    ]);

    // PERSISTENT MEMORY: Agent Logs
    const [agentLogs, setAgentLogs] = useState({});

    // Live Agent Data for Workstation
    const activeAgent = selectedAgent ? agents.find(a => a.id === selectedAgent.id) : null;
    const activeLogs = selectedAgent ? (agentLogs[selectedAgent.id] || []) : [];

    // ACTIVATE STREAMING & CAPTURE LOGS
    const isConnected = useCouncilStream((newAgentsFn) => {
        // useCouncilStream calls setAgents, we hijack it to also capture logs
        setAgents(prev => {
            const nextAgents = typeof newAgentsFn === 'function' ? newAgentsFn(prev) : newAgentsFn;

            // Check for new actions and append to central log
            nextAgents.forEach(nextAgent => {
                const prevAgent = prev.find(p => p.id === nextAgent.id);
                // If there is a meaningful stream update, save it
                if (prevAgent && nextAgent.lastAction !== prevAgent.lastAction
                    && nextAgent.lastAction !== 'Ready'
                    && !nextAgent.lastAction.startsWith('Ready')
                    && nextAgent.lastAction !== 'Processing...') {

                    const newLog = `\n> [STREAM] ${nextAgent.lastAction}`;

                    setAgentLogs(prevLogs => {
                        const currentAgentLogs = prevLogs[nextAgent.id] || [];
                        // Avoid exact duplicates at the end
                        if (currentAgentLogs[currentAgentLogs.length - 1] === newLog) return prevLogs;

                        return {
                            ...prevLogs,
                            [nextAgent.id]: [...currentAgentLogs, newLog]
                        };
                    });
                }
            });

            return nextAgents;
        });
    });

    const renderCouncilContent = () => (
        <div className="flex h-full w-full">
            {/* LEFT PANEL: LEADER CONSOLE (40%) */}
            <div className="w-[40%] border-r border-slate-900 flex flex-col relative z-10 glass-panel">
                <LeaderConsole mode={mode} setMode={setMode} />
            </div>

            {/* RIGHT PANEL: COUNCIL GRID OR WORKSTATION (60%) */}
            <div className="w-[60%] relative z-10 bg-slate-900/30">
                {activeAgent ? (
                    <Workstation
                        agent={activeAgent}
                        initialLogs={activeLogs}
                        onClose={() => setSelectedAgent(null)}
                    />
                ) : (
                    <CouncilGrid
                        agents={agents}
                        onAgentClick={(agent) => setSelectedAgent(agent)}
                    />
                )}
            </div>
        </div>
    );

    return (
        <MainLayout
            activeTab={activeTab}
            onTabChange={setActiveTab}
            isConnected={isConnected}
        >
            {activeTab === 'council' && renderCouncilContent()}
            {activeTab === 'files' && (
                <div className="flex items-center justify-center h-full text-slate-500 font-mono flex-col gap-4">
                    <div className="text-4xl opacity-20">📁</div>
                    <div>FILE SYSTEM (PHASE 5)</div>
                    <div className="text-xs opacity-50">Waiting for activation key...</div>
                </div>
            )}
            {activeTab === 'browser' && (
                <div className="flex items-center justify-center h-full text-slate-500 font-mono flex-col gap-4">
                    <div className="text-4xl opacity-20">🌐</div>
                    <div>WEB BROWSER (UPCOMING)</div>
                </div>
            )}
            {activeTab === 'monitor' && (
                <div className="flex items-center justify-center h-full text-slate-500 font-mono flex-col gap-4">
                    <div className="text-4xl opacity-20">📊</div>
                    <div>SYSTEM MONITOR</div>
                </div>
            )}
            {activeTab === 'terminal' && (
                <div className="flex items-center justify-center h-full text-slate-500 font-mono flex-col gap-4">
                    <div className="text-4xl opacity-20">_</div>
                    <div>GLOBAL TERMINAL</div>
                </div>
            )}
        </MainLayout>
    );
};

export default DevPanel;
