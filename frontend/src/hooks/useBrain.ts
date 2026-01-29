import { useState, useEffect, useRef, useCallback } from 'react';

export type Message = {
    id: string;
    role: 'user' | 'brain' | 'system';
    text: string;
    timestamp: number;
};

export type BrainStatus = 'disconnected' | 'connecting' | 'connected' | 'error';

export function useBrain(url: string = 'ws://127.0.0.1:8000/ws/brain') {
    const [status, setStatus] = useState<BrainStatus>('disconnected');
    const [messages, setMessages] = useState<Message[]>([]);
    const ws = useRef<WebSocket | null>(null);

    useEffect(() => {
        connect();
        return () => {
            if (ws.current) ws.current.close();
        };
    }, [url]);

    const connect = () => {
        setStatus('connecting');
        const socket = new WebSocket(url);
        ws.current = socket;

        socket.onopen = () => {
            setStatus('connected');
            addSystemMessage('Neural Link Established.');
        };

        socket.onclose = () => {
            setStatus('disconnected');
            addSystemMessage('Neural Link Lost. Retrying...');
            // Simple reconnect logic
            setTimeout(connect, 3000);
        };

        socket.onerror = (error) => {
            console.error("WebSocket Error:", error);
            setStatus('error');
        };

        socket.onmessage = (event) => {
            const text = event.data;
            addMessage('brain', text);
        };
    };

    const addMessage = (role: Message['role'], text: string) => {
        setMessages(prev => [...prev, {
            id: Date.now().toString() + Math.random().toString(),
            role,
            text,
            timestamp: Date.now()
        }]);
    };

    const addSystemMessage = (text: string) => addMessage('system', text);

    const sendCommand = useCallback((command: string) => {
        if (ws.current && ws.current.readyState === WebSocket.OPEN) {
            addMessage('user', command);
            ws.current.send(command);
        } else {
            addSystemMessage('Error: Brain not connected.');
        }
    }, []);

    return { status, messages, sendCommand };
}
