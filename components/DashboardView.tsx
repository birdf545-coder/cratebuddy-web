'use client'

import { Music2, ListMusic, ShoppingCart, Heart, TrendingUp, Clock, Disc3 } from 'lucide-react'

const stats = [
  { label: 'Total Tracks', value: '2,341', icon: Music2, color: '#7c3aed', change: '+48 this week' },
  { label: 'Playlists', value: '24', icon: ListMusic, color: '#06b6d4', change: '3 new' },
  { label: 'Purchase Queue', value: '17', icon: ShoppingCart, color: '#f59e0b', change: '$340 est.' },
  { label: 'Favorites', value: '186', icon: Heart, color: '#ec4899', change: '+12 this week' },
]

const recentActivity = [
  { action: 'Playlist created', detail: 'Peak Hour Set 130-135 BPM', time: '2h ago', icon: ListMusic, color: '#06b6d4' },
  { action: 'Track added to favorites', detail: 'Surgeon — Magneze', time: '3h ago', icon: Heart, color: '#ec4899' },
  { action: 'Purchase link saved', detail: 'Blawan — Woke Up Right Handed (Vinyl)', time: '5h ago', icon: ShoppingCart, color: '#f59e0b' },
  { action: 'Library synced', detail: 'Rekordbox XML updated', time: '1d ago', icon: Disc3, color: '#7c3aed' },
  { action: 'Research completed', detail: 'Tresor label — 8 new releases found', time: '2d ago', icon: TrendingUp, color: '#22c55e' },
]

const topGenres = [
  { name: 'Techno', count: 842, pct: 36 },
  { name: 'Dub Techno', count: 421, pct: 18 },
  { name: 'Industrial Techno', count: 305, pct: 13 },
  { name: 'Electro', count: 268, pct: 11 },
  { name: 'Other', count: 505, pct: 22 },
]

const genreColors = ['#7c3aed', '#06b6d4', '#ec4899', '#f59e0b', '#44445a']

export default function DashboardView() {
  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
          Dashboard
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
          Last sync: 2 hours ago · Rekordbox 7.2.1
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' }}>
        {stats.map(({ label, value, icon: Icon, color, change }) => (
          <div key={label} style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '20px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: `${color}20`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={18} color={color} />
              </div>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '2px' }}>
              {value}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>{label}</div>
            <div style={{ fontSize: '12px', color: '#22c55e' }}>{change}</div>
          </div>
        ))}
      </div>

      {/* Two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {/* Recent Activity */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Clock size={16} color="var(--text-secondary)" />
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>Recent Activity</span>
          </div>
          {recentActivity.map((item, i) => (
            <div key={i} style={{
              display: 'flex', gap: '12px', alignItems: 'flex-start',
              paddingBottom: i < recentActivity.length - 1 ? '14px' : 0,
              marginBottom: i < recentActivity.length - 1 ? '14px' : 0,
              borderBottom: i < recentActivity.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '8px',
                background: `${item.color}15`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <item.icon size={14} color={item.color} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '1px' }}>{item.action}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.detail}</div>
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', flexShrink: 0 }}>{item.time}</div>
            </div>
          ))}
        </div>

        {/* Genre Breakdown */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <TrendingUp size={16} color="var(--text-secondary)" />
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>Library Breakdown</span>
          </div>
          {/* Donut-style bar */}
          <div style={{ display: 'flex', height: '8px', borderRadius: '4px', overflow: 'hidden', marginBottom: '20px', gap: '2px' }}>
            {topGenres.map((g, i) => (
              <div key={g.name} style={{ width: `${g.pct}%`, background: genreColors[i], borderRadius: '2px' }} />
            ))}
          </div>
          {topGenres.map((g, i) => (
            <div key={g.name} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginBottom: '12px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '3px', background: genreColors[i], flexShrink: 0 }} />
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{g.name}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500 }}>{g.count.toLocaleString()}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', width: '32px', textAlign: 'right' }}>{g.pct}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
