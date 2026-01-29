import { useState, useEffect, useRef } from 'react'
import { MessagesSquare, Globe, Send, Cpu, Wifi, WifiOff } from 'lucide-react'
import { useBrain, type Message } from './hooks/useBrain'

// --- Components ---

const StatusIndicator = ({ status }: { status: string }) => {
  const colors = {
    'connected': 'rgb(10, 255, 0)',
    'connecting': 'rgb(234, 179, 8)',
    'disconnected': 'rgb(239, 68, 68)',
    'error': 'rgb(185, 28, 28)'
  };
  const color = colors[status as keyof typeof colors] || 'rgb(107, 114, 128)';
  const Icon = status === 'connected' ? Wifi : WifiOff;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', fontFamily: 'monospace', textTransform: 'uppercase', color }}>
      <Icon size={14} />
      <span>{status}</span>
    </div>
  );
};

const ChatMessage = ({ msg }: { msg: Message }) => {
  const isUser = msg.role === 'user';
  const isSystem = msg.role === 'system';

  if (isSystem) return <div style={{ color: '#52525b', fontSize: '0.75rem', fontFamily: 'monospace', padding: '0.25rem 0', textAlign: 'center' }}>[{msg.text}]</div>;

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: isUser ? 'flex-end' : 'flex-start',
    marginBottom: '1rem'
  };

  const bubbleStyle: React.CSSProperties = {
    maxWidth: '85%',
    padding: '0.75rem',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    backgroundColor: isUser ? '#27272a' : 'rgba(0, 243, 255, 0.1)',
    color: isUser ? 'white' : '#00f3ff',
    border: isUser ? '1px solid #3f3f46' : '1px solid rgba(0, 243, 255, 0.2)'
  };

  return (
    <div style={containerStyle}>
      <div style={bubbleStyle}>
        {msg.text}
      </div>
      <span style={{ fontSize: '0.625rem', color: '#52525b', marginTop: '0.25rem' }}>{new Date(msg.timestamp).toLocaleTimeString()}</span>
    </div>
  );
};

const ChatPanel = ({ sendMessage, messages, status }: { sendMessage: (t: string) => void, messages: Message[], status: string }) => {
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#111', borderRight: '1px solid rgba(255,255,255,0.1)', minWidth: 0 }}>
      {/* Header */}
      <div style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#00f3ff', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MessagesSquare size={18} />
          <h2 style={{ fontWeight: 'bold', letterSpacing: '0.05em', fontSize: '0.875rem' }}>COMMAND CENTER</h2>
        </div>
        <StatusIndicator status={status} />
      </div>

      {/* Message Area */}
      <div className="custom-scrollbar" style={{ flex: 1, padding: '1rem', overflowY: 'auto', fontFamily: 'monospace' }}>
        {messages.length === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#52525b', gap: '0.5rem', opacity: 0.5 }}>
            <Cpu size={48} />
            <p>Awaiting Neural Input...</p>
          </div>
        )}
        {messages.map(m => <ChatMessage key={m.id} msg={m} />)}
        <div ref={endRef} />
      </div>

      {/* Input Area */}
      <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', position: 'relative', flexShrink: 0 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Enter command to Brain Agent..."
          style={{
            width: '100%', backgroundColor: '#18181b', border: '1px solid #3f3f46', padding: '0.75rem', paddingRight: '2.5rem', borderRadius: '0.375rem', color: 'white', outline: 'none'
          }}
          autoFocus
          disabled={status !== 'connected'}
        />
        <button
          onClick={handleSend}
          style={{ position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: '#71717a', background: 'none', border: 'none', cursor: 'pointer' }}
          disabled={status !== 'connected'}
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

const BrowserPanel = () => (
  <div style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#050505', position: 'relative', overflow: 'hidden', minWidth: 0 }}>
    <div style={{ height: '3rem', backgroundColor: '#18181b', borderBottom: '1px solid black', display: 'flex', alignItems: 'center', padding: '0 1rem', gap: '1rem', flexShrink: 0, zIndex: 10, position: 'relative' }}>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <div style={{ width: '0.75rem', height: '0.75rem', borderRadius: '9999px', backgroundColor: 'rgba(239, 68, 68, 0.5)' }} />
        <div style={{ width: '0.75rem', height: '0.75rem', borderRadius: '9999px', backgroundColor: 'rgba(234, 179, 8, 0.5)' }} />
        <div style={{ width: '0.75rem', height: '0.75rem', borderRadius: '9999px', backgroundColor: 'rgba(34, 197, 94, 0.5)' }} />
      </div>
      <div style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: '0.125rem', padding: '0.25rem 0.75rem', fontSize: '0.75rem', color: '#71717a', fontFamily: 'monospace', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        <Globe size={12} />
        some-os://browser/welcome
      </div>
    </div>

    <div style={{ flex: 1, position: 'relative', width: '100%', height: '100%', backgroundColor: 'rgba(255,255,255,0.05)' }}>
      <webview
        src="https://www.google.com"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
      />
    </div>
  </div>
)

function App() {
  const { status, messages, sendCommand } = useBrain();

  return (
    <div style={{ height: '100vh', width: '100vw', backgroundColor: '#050505', color: 'white', overflow: 'hidden', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'row' }}>
      {/* Fixed Width Sidebar - No resizing library to prevent collapse bugs */}
      <div style={{ width: '400px', height: '100%', display: 'flex', flexDirection: 'column', flexShrink: 0, borderRight: '1px solid #333' }}>
        <ChatPanel status={status} messages={messages} sendMessage={sendCommand} />
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>
        <BrowserPanel />
      </div>
    </div>
  )
}

export default App
