'use client'

import { Heart, ShoppingCart, Play, Music2 } from 'lucide-react'

import { favorites, genreColors } from '@/features/favorites/mock'

export default function FavoritesView() {
  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>Favorites</h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{favorites.length} tracks saved</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {favorites.map((track, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: '14px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            padding: '12px 16px',
            transition: 'border-color 0.15s',
            cursor: 'pointer',
          }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
          >
            {/* Number */}
            <div style={{ width: '24px', fontSize: '13px', color: 'var(--text-muted)', textAlign: 'right', flexShrink: 0 }}>
              {i + 1}
            </div>

            {/* Icon */}
            <div style={{
              width: '36px', height: '36px', borderRadius: '8px',
              background: `${genreColors[track.genre] || '#7c3aed'}15`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Music2 size={16} color={genreColors[track.genre] || '#7c3aed'} />
            </div>

            {/* Track info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {track.title}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                {track.artist} · {track.label}
              </div>
            </div>

            {/* Genre */}
            <div style={{
              padding: '3px 10px', borderRadius: '20px',
              background: `${genreColors[track.genre] || '#7c3aed'}15`,
              color: genreColors[track.genre] || '#7c3aed',
              fontSize: '11px', fontWeight: 500, flexShrink: 0,
            }}>
              {track.genre}
            </div>

            {/* Meta */}
            <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: 'var(--text-muted)', flexShrink: 0 }}>
              <span>{track.bpm} BPM</span>
              <span style={{ width: '28px' }}>{track.key}</span>
            </div>

            {/* Time */}
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', flexShrink: 0, minWidth: '50px', textAlign: 'right' }}>
              {track.likedAt}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
              <button style={{
                width: '28px', height: '28px', borderRadius: '7px',
                background: 'transparent', border: '1px solid var(--border)',
                cursor: 'pointer', color: '#ec4899',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Heart size={12} fill="#ec4899" />
              </button>
              <button style={{
                width: '28px', height: '28px', borderRadius: '7px',
                background: 'transparent', border: '1px solid var(--border)',
                cursor: 'pointer', color: 'var(--text-muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <ShoppingCart size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
