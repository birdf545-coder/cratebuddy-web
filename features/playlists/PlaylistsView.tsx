'use client'

import { ListMusic, Play, MoreHorizontal, Plus, Clock } from 'lucide-react'

import { playlists, tagColors } from '@/features/playlists/mock'

export default function PlaylistsView() {
  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>Playlists</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{playlists.length} playlists · Synced with Rekordbox</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '10px 16px',
          background: 'var(--accent)',
          border: 'none',
          borderRadius: '10px',
          color: 'white',
          fontSize: '14px',
          fontWeight: 500,
          cursor: 'pointer',
        }}>
          <Plus size={16} />
          New Playlist
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {playlists.map((pl, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '16px 20px',
            cursor: 'pointer',
            transition: 'border-color 0.15s',
          }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
          >
            {/* Icon */}
            <div style={{
              width: '44px', height: '44px', borderRadius: '10px',
              background: `${tagColors[pl.tag] || '#7c3aed'}20`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <ListMusic size={20} color={tagColors[pl.tag] || '#7c3aed'} />
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>{pl.name}</span>
                <span style={{
                  fontSize: '11px',
                  padding: '2px 8px',
                  borderRadius: '20px',
                  background: `${tagColors[pl.tag] || '#7c3aed'}20`,
                  color: tagColors[pl.tag] || '#7c3aed',
                  fontWeight: 500,
                }}>{pl.tag}</span>
              </div>
              <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <span>{pl.tracks} tracks</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><Clock size={11} />{pl.duration}</span>
                <span>BPM {pl.bpm}</span>
                <span>Key {pl.key}</span>
              </div>
            </div>

            {/* Right */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{pl.updated}</span>
              <button style={{
                width: '32px', height: '32px', borderRadius: '8px',
                background: 'var(--accent)',
                border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Play size={13} color="white" fill="white" />
              </button>
              <button style={{
                width: '32px', height: '32px', borderRadius: '8px',
                background: 'transparent', border: '1px solid var(--border)',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-muted)',
              }}>
                <MoreHorizontal size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
