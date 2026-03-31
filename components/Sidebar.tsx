'use client'

import { LayoutDashboard, ListMusic, ShoppingCart, Heart, Settings, Disc3, MessageCircle, Library, CloudUpload } from 'lucide-react'
import type { View } from '@/app/page'

interface SidebarProps {
  activeView: View
  setActiveView: (v: View) => void
}

const navItems = [
  { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'collection' as View, label: 'My Collection', icon: Library },
  { id: 'playlists' as View, label: 'Playlists', icon: ListMusic },
  { id: 'purchases' as View, label: 'Purchases', icon: ShoppingCart },
  { id: 'favorites' as View, label: 'Favorites', icon: Heart },
  { id: 'recovery' as View, label: 'Recovery', icon: CloudUpload },
]

export default function Sidebar({ activeView, setActiveView }: SidebarProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="desktop-sidebar" style={{
        width: '220px',
        minWidth: '220px',
        background: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
      }}>
        {/* Logo */}
        <div
          onClick={() => setActiveView('chat')}
          style={{
            padding: '24px 20px 20px',
            cursor: 'pointer',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Disc3 size={18} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)', letterSpacing: '-0.3px' }}>
              Crate Buddy
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '1px' }}>
              AI DJ Assistant
            </div>
          </div>
        </div>

        {/* Chat button */}
        <div style={{ padding: '12px 8px 4px' }}>
          <button
            onClick={() => setActiveView('chat')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 12px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              marginBottom: '2px',
              background: activeView === 'chat' ? 'rgba(124,58,237,0.15)' : 'transparent',
              color: activeView === 'chat' ? 'var(--accent-light)' : 'var(--text-secondary)',
              fontSize: '14px',
              fontWeight: activeView === 'chat' ? 600 : 400,
              transition: 'all 0.15s ease',
              textAlign: 'left',
            }}
          >
            <MessageCircle size={16} />
            Chat
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '0 8px' }}>
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = activeView === id
            return (
              <button
                key={id}
                onClick={() => setActiveView(id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  marginBottom: '2px',
                  background: active ? 'rgba(124,58,237,0.15)' : 'transparent',
                  color: active ? 'var(--accent-light)' : 'var(--text-secondary)',
                  fontSize: '14px',
                  fontWeight: active ? 600 : 400,
                  transition: 'all 0.15s ease',
                  textAlign: 'left',
                }}
              >
                <Icon size={16} strokeWidth={active ? 2.5 : 2} />
                {label}
              </button>
            )
          })}
        </nav>

        {/* Bottom */}
        <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border)' }}>
          <button style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
            padding: '10px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
            background: 'transparent', color: 'var(--text-muted)', fontSize: '14px',
            transition: 'all 0.15s ease',
          }}>
            <Settings size={16} />
            Settings
          </button>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '10px 12px', marginTop: '4px',
          }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: 700, color: 'white', flexShrink: 0,
            }}>J</div>
            <div>
              <div style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500 }}>Julián</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Pro Plan</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-nav">
        {[{ id: 'chat' as View, label: 'Chat', icon: MessageCircle }, ...navItems].map(({ id, label, icon: Icon }) => {
          const active = activeView === id
          return (
            <button
              key={id}
              onClick={() => setActiveView(id)}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '3px',
                padding: '8px 4px',
                border: 'none',
                background: 'transparent',
                color: active ? 'var(--accent-light)' : 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '10px',
                fontWeight: active ? 600 : 400,
              }}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 2} />
              {label}
            </button>
          )
        })}
      </nav>

      <style>{`
        .desktop-sidebar { display: flex; }
        .mobile-nav { display: none; }

        @media (max-width: 640px) {
          .desktop-sidebar { display: none !important; }
          .mobile-nav {
            display: flex;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: var(--bg-sidebar);
            border-top: 1px solid var(--border);
            z-index: 100;
            padding-bottom: env(safe-area-inset-bottom);
          }
        }
      `}</style>
    </>
  )
}
