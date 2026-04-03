'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Disc3, Settings } from 'lucide-react'
import { navItems } from '@/features/layout/sidebar-nav'
import type { AppView } from '@/lib/types/domain'

function pathToView(pathname: string): AppView {
  const cleaned = pathname === '/' ? '/chat' : pathname
  const match = navItems.find((item) => item.href === cleaned)
  return match?.id ?? 'chat'
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const activeView = pathToView(pathname)

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-main)' }}>
      <aside
        className="desktop-sidebar"
        style={{
          width: '220px',
          minWidth: '220px',
          background: 'var(--bg-sidebar)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
        }}
      >
        <Link
          href="/chat"
          style={{
            padding: '24px 20px 20px',
            cursor: 'pointer',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Disc3 size={18} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)', letterSpacing: '-0.3px' }}>
              Crate Buddy
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '1px' }}>AI DJ Assistant</div>
          </div>
        </Link>

        <nav style={{ flex: 1, padding: '12px 8px 0' }}>
          {navItems.map(({ id, label, href, icon: Icon }) => {
            const active = activeView === id
            return (
              <Link
                key={id}
                href={href}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  marginBottom: '2px',
                  background: active ? 'rgba(124,58,237,0.15)' : 'transparent',
                  color: active ? 'var(--accent-light)' : 'var(--text-secondary)',
                  fontSize: '14px',
                  fontWeight: active ? 600 : 400,
                  transition: 'all 0.15s ease',
                  textAlign: 'left',
                  textDecoration: 'none',
                }}
              >
                <Icon size={16} strokeWidth={active ? 2.5 : 2} />
                {label}
              </Link>
            )
          })}
        </nav>

        <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border)' }}>
          <button
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 12px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              background: 'transparent',
              color: 'var(--text-muted)',
              fontSize: '14px',
              transition: 'all 0.15s ease',
            }}
          >
            <Settings size={16} />
            Settings
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', marginTop: '4px' }}>
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 700,
                color: 'white',
                flexShrink: 0,
              }}
            >
              J
            </div>
            <div>
              <div style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500 }}>Julián</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Pro Plan</div>
            </div>
          </div>
        </div>
      </aside>

      <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', paddingBottom: 'var(--mobile-nav-height, 0)' }}>
        {children}
      </main>

      <nav className="mobile-nav">
        {navItems.map(({ id, label, href, icon: Icon }) => {
          const active = activeView === id
          return (
            <Link
              key={id}
              href={href}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '3px',
                padding: '8px 4px',
                color: active ? 'var(--accent-light)' : 'var(--text-muted)',
                fontSize: '10px',
                fontWeight: active ? 600 : 400,
                textDecoration: 'none',
              }}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 2} />
              {label}
            </Link>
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
    </div>
  )
}
