'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Mic, MicOff, Disc3, Music2, Zap } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const WELCOME_MSG: Message = {
  id: '0',
  role: 'assistant',
  content: "Welcome to Crate Buddy 🎛️\n\nI'm your AI DJ assistant. I can help you:\n\n• **Research** new tracks, labels, and artists\n• **Build playlists** by BPM, key, genre, or mood\n• **Find purchase links** across Beatport, Discogs, and Bandcamp\n• **Organize your library** and sync with Rekordbox\n\nWhat do you want to dig into today?",
  timestamp: new Date(),
}

const SUGGESTIONS = [
  "Build a 130 BPM Dub Techno playlist",
  "What did Surgeon release in the last 3 months?",
  "Find harmonically compatible tracks for 6A",
  "Search Bandcamp for new Detroit Electro",
]

function formatContent(text: string) {
  const lines = text.split('\n')
  return lines.map((line, i) => {
    const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    return (
      <span key={i}>
        <span dangerouslySetInnerHTML={{ __html: formatted }} />
        {i < lines.length - 1 && <br />}
      </span>
    )
  })
}

export default function ChatView() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MSG])
  const [input, setInput] = useState('')
  const [recording, setRecording] = useState(false)
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = async (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setTyping(true)

    // Simulated response
    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800))
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: `Got it. Working on: **"${text.trim()}"**\n\nThis feature is coming soon — the AI research engine is being connected. Stay tuned.`,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, botMsg])
    setTyping(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', maxWidth: '860px', margin: '0 auto', width: '100%' }}>
      {/* Header */}
      <div style={{
        padding: '16px 24px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        {/* Mobile logo */}
        <div className="mobile-logo" style={{
          width: '28px', height: '28px', borderRadius: '7px',
          background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
          display: 'none', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, marginRight: '2px',
        }}>
          <Disc3 size={14} color="white" />
        </div>
        <div style={{
          width: '8px', height: '8px', borderRadius: '50%',
          background: '#22c55e',
          boxShadow: '0 0 6px #22c55e',
          flexShrink: 0,
        }} />
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          Crate Buddy is online — connected to Spotify, Discogs, Bandcamp
        </span>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .mobile-logo { display: flex !important; }
        }
      `}</style>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 24px 0' }}>
        {messages.map(msg => (
          <div key={msg.id} style={{
            display: 'flex',
            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            marginBottom: '16px',
            gap: '10px',
            alignItems: 'flex-start',
          }}>
            {msg.role === 'assistant' && (
              <div style={{
                width: '30px', height: '30px', borderRadius: '8px',
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, marginTop: '2px',
              }}>
                <Disc3 size={15} color="white" />
              </div>
            )}
            <div style={{
              maxWidth: '70%',
              padding: '12px 16px',
              borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '4px 18px 18px 18px',
              background: msg.role === 'user'
                ? 'linear-gradient(135deg, #7c3aed, #6d28d9)'
                : 'var(--bg-card)',
              border: msg.role === 'assistant' ? '1px solid var(--border)' : 'none',
              fontSize: '14px',
              lineHeight: '1.6',
              color: 'var(--text-primary)',
            }}>
              {formatContent(msg.content)}
              <div style={{ fontSize: '11px', color: msg.role === 'user' ? 'rgba(255,255,255,0.5)' : 'var(--text-muted)', marginTop: '6px' }}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {typing && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '16px' }}>
            <div style={{
              width: '30px', height: '30px', borderRadius: '8px',
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Disc3 size={15} color="white" />
            </div>
            <div style={{
              padding: '14px 18px',
              borderRadius: '4px 18px 18px 18px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              display: 'flex', gap: '5px', alignItems: 'center',
            }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  width: '6px', height: '6px', borderRadius: '50%',
                  background: 'var(--accent-light)',
                  animation: `bounce 1.2s infinite ${i * 0.2}s`,
                }} />
              ))}
            </div>
          </div>
        )}

        {/* Suggestions (only if 1 message) */}
        {messages.length === 1 && (
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Try asking
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '20px',
                    border: '1px solid var(--border)',
                    background: 'var(--bg-card)',
                    color: 'var(--text-secondary)',
                    fontSize: '13px',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.borderColor = 'var(--accent)'
                    el.style.color = 'var(--accent-light)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.borderColor = 'var(--border)'
                    el.style.color = 'var(--text-secondary)'
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '16px 24px 24px' }}>
        <div style={{
          display: 'flex',
          gap: '10px',
          background: 'var(--bg-input)',
          border: '1px solid var(--border)',
          borderRadius: '14px',
          padding: '8px 8px 8px 16px',
          alignItems: 'flex-end',
          transition: 'border-color 0.15s',
        }}
          onFocus={() => {}}
        >
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Crate Buddy anything... or send a voice note 🎤"
            rows={1}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: '14px',
              resize: 'none',
              lineHeight: '1.5',
              padding: '4px 0',
              fontFamily: 'inherit',
              maxHeight: '120px',
            }}
          />
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center', paddingBottom: '2px' }}>
            <button
              onClick={() => setRecording(!recording)}
              title="Voice note"
              style={{
                width: '36px', height: '36px',
                borderRadius: '10px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: recording ? 'rgba(239,68,68,0.2)' : 'transparent',
                color: recording ? '#ef4444' : 'var(--text-muted)',
                transition: 'all 0.15s',
              }}
            >
              {recording ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim()}
              style={{
                width: '36px', height: '36px',
                borderRadius: '10px',
                border: 'none',
                cursor: input.trim() ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: input.trim() ? 'var(--accent)' : 'var(--bg-card)',
                color: input.trim() ? 'white' : 'var(--text-muted)',
                transition: 'all 0.15s',
              }}
            >
              <Send size={15} />
            </button>
          </div>
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '8px' }}>
          Enter to send · Shift+Enter for new line
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
