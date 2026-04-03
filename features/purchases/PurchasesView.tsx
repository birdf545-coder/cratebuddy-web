'use client'

import { ShoppingCart, ExternalLink, Trash2, CheckCircle } from 'lucide-react'

import { purchases, sourceColors } from '@/features/purchases/mock'

export default function PurchasesView() {
  const pending = purchases.filter(p => p.status === 'pending')
  const purchased = purchases.filter(p => p.status === 'purchased')
  const totalEst = pending.reduce((sum, p) => sum + parseFloat(p.price.replace('$', '')), 0)

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)' }}>Purchases</h1>
        <div style={{
          padding: '8px 16px', borderRadius: '10px',
          background: 'rgba(245,158,11,0.1)',
          border: '1px solid rgba(245,158,11,0.2)',
          fontSize: '13px', color: '#f59e0b', fontWeight: 600,
        }}>
          Queue: ${totalEst.toFixed(2)} est.
        </div>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '28px' }}>
        Tracks researched by Crate Buddy — ready to buy
      </p>

      <Section title="Pending Purchase" count={pending.length} items={pending} />
      <Section title="Purchased" count={purchased.length} items={purchased} dimmed />
    </div>
  )
}

function Section({ title, count, items, dimmed = false }: { title: string; count: number; items: typeof purchases; dimmed?: boolean }) {
  return (
    <div style={{ marginBottom: '32px' }}>
      <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
        {title} ({count})
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {items.map((item, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '14px 18px',
            opacity: dimmed ? 0.5 : 1,
            transition: 'border-color 0.15s',
          }}
            onMouseEnter={e => { if (!dimmed) (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)' }}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
          >
            {/* Status icon */}
            <div style={{ flexShrink: 0 }}>
              {item.status === 'purchased'
                ? <CheckCircle size={18} color="#22c55e" />
                : <ShoppingCart size={18} color="var(--text-muted)" />
              }
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '3px' }}>
                {item.artist} — {item.title}
              </div>
              <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <span>{item.label}</span>
                <span>{item.format}</span>
                <span>BPM {item.bpm}</span>
                <span>Key {item.key}</span>
              </div>
            </div>

            {/* Source badge */}
            <div style={{
              padding: '4px 10px', borderRadius: '20px',
              background: `${sourceColors[item.source] || '#7c3aed'}15`,
              color: sourceColors[item.source] || '#7c3aed',
              fontSize: '12px', fontWeight: 500, flexShrink: 0,
            }}>
              {item.source}
            </div>

            {/* Price */}
            <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', flexShrink: 0, minWidth: '60px', textAlign: 'right' }}>
              {item.price}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
              <button style={{
                width: '32px', height: '32px', borderRadius: '8px',
                background: 'var(--accent)',
                border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }} title="Open link">
                <ExternalLink size={13} color="white" />
              </button>
              <button style={{
                width: '32px', height: '32px', borderRadius: '8px',
                background: 'transparent',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-muted)',
              }} title="Remove">
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
