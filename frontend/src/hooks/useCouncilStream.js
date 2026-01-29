import { useEffect, useRef, useState } from 'react';

export const useCouncilStream = (setAgents) => {
    const ws = useRef(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        // WebSocket Baglantisi
        const connect = () => {
            const socket = new WebSocket('ws://localhost:8000/api/council/ws');

            socket.onopen = () => {
                console.log("[WS] Connected to Council Stream");
                setIsConnected(true);
            };

            socket.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);

                    if (data.type === 'status') {
                        setAgents(prev => prev.map(agent =>
                            agent.id === data.agent_id
                                ? { ...agent, status: data.payload, lastAction: data.payload === 'working' ? 'Processing...' : agent.lastAction }
                                : agent
                        ));
                    }
                    else if (data.type === 'log') {
                        setAgents(prev => prev.map(agent =>
                            agent.id === data.agent_id
                                ? { ...agent, lastAction: data.payload }
                                : agent
                        ));
                    }

                } catch (e) {
                    console.error("[WS] Parse Error", e);
                }
            };

            socket.onclose = () => {
                console.log("[WS] Disconnected, retrying...");
                setIsConnected(false);
                setTimeout(connect, 3000);
            };

            ws.current = socket;
        };

        connect();

        return () => {
            if (ws.current) ws.current.close();
        };
    }, [setAgents]);

    return isConnected;
};
