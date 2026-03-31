'use client'

import { Disc3, Music, User, Search, Filter, Play, Heart, MoreHorizontal } from 'lucide-react'
import { useState } from 'react'

type Tab = 'all' | 'artists' | 'songs' | 'albums'

const mockArtists = [
  { name: 'Kerri Chandler', tracks: 47, genre: 'Deep House', img: '🎹' },
  { name: 'Larry Heard', tracks: 32, genre: 'Deep House', img: '🎵' },
  { name: 'Moodymann', tracks: 28, genre: 'Detroit House', img: '🎷' },
  { name: 'Theo Parrish', tracks: 24, genre: 'Deep House', img: '🥁' },
  { name: 'Ron Trent', tracks: 19, genre: 'Deep House', img: '🎶' },
  { name: 'DJ Spinna', tracks: 16, genre: 'Hip-Hop / House', img: '🎧' },
]

const mockSongs = [
  { title: 'Rain', artist: 'Kerri Chandler', bpm: 122, key: 'Am', added: '2 days ago', fav: true },
  { title: 'Can You Feel It', artist: 'Larry Heard', bpm: 118, key: 'Cm', added: '5 days ago', fav: true },
  { title: 'Desire', artist: 'Moodymann', bpm: 124, key: 'Fm', added: '1 week ago', fav: false },
  { title: 'Falling Up', artist: 'Theo Parrish', bpm: 126, key: 'Gm', added: '1 week ago', fav: false },
  { title: 'Altered States', artist: 'Ron Trent', bpm: 120, key: 'Dm', added: '2 weeks ago', fav: true },
  { title: 'Loran\'s Dance', artist: 'DJ Spinna', bpm: 116, key: 'Bbm', added: '2 weeks ago', fav: false },
  { title: 'So Let Us Carry On', artist: 'Kerri Chandler', bpm: 121, key: 'Em', added: '3 weeks ago', fav: true },
  { title: 'The Sun Can\'t Compare', artist: 'Larry Heard', bpm: 110, key: 'Ab', added: '3 weeks ago', fav: false },
]

const mockAlbums = [
  { title: 'Spaces and Places', artist: 'Kerri Chandler', year: 2022, tracks: 14, img: '💿' },
  { title: 'Sceneries Not Songs Vol. 1', artist: 'Larry Heard', year: 1994, tracks: 8, img: '💿' },
  { title: 'Silentintroduction', artist: 'Moodymann', year: 1997, tracks: 10, img: '💿' },
  { title: 'First Floor', artist: 'Theo Parrish', year: 2000, tracks: 12, img: '💿' },
]

export default function CollectionView() {
  const [tab, setTab] = useState<Tab>('all')
  const [search, setSearch] = useState('')

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: 166 },
    { id: 'artists', label: 'Artists', count: mockArtists.length },
    { id: 'songs', label: 'Songs', count: mockSongs.length },
    { id: 'albums', label: 'Albums', count: mockAlbums.length },
  ]

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '24px 28px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              My Collection
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
              166 tracks · 6 artists · 4 albums
            </p>
          </div>
          <button style={{
            padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', color: 'white',
            fontSize: '13px', fontWeight: 600,
          }}>
            + Add Music
          </button>
        </div>

        {/* Search */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center', gap: '8px',
            background: 'var(--bg-input)', borderRadius: '8px', padding: '8px 12px',
            border: '1px solid var(--border)',
          }}>
            <Search size={14} color="var(--text-muted)" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search your collection..."
              style={{
                flex: 1, border: 'none', background: 'transparent', outline: 'none',
                color: 'var(--text-primary)', fontSize: '13px',
              }}
            />
          </div>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px',
            borderRadius: '8px', border: '1px solid var(--border)', cursor: 'pointer',
            background: 'var(--bg-card)', color: 'var(--text-secondary)', fontSize: '13px',
          }}>
            <Filter size={14} /> Filter
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px' }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: '6px 14px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                background: tab === t.id ? 'rgba(124,58,237,0.15)' : 'transparent',
                color: tab === t.id ? 'var(--accent-light)' : 'var(--text-secondary)',
                fontSize: '13px', fontWeight: tab === t.id ? 600 : 400,
              }}
            >
              {t.label} <span style={{ opacity: 0.6, fontSize: '11px' }}>({t.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'auto', padding: '16px 28px' }}>
        {(tab === 'all' || tab === 'artists') && (
          <div style={{ marginBottom: '28px' }}>
            {tab === 'all' && <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 12px' }}>Artists</h3>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px' }}>
              {mockArtists.map(a => (
                <div key={a.name} style={{
                  background: 'var(--bg-card)', borderRadius: '12px', padding: '16px',
                  border: '1px solid var(--border)', cursor: 'pointer',
                  transition: 'border-color 0.15s',
                }}>
                  <div style={{
                    width: '48px', height: '48px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.2))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '22px', marginBottom: '10px',
                  }}>{a.img}</div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{a.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {a.tracks} tracks · {a.genre}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(tab === 'all' || tab === 'songs') && (
          <div style={{ marginBottom: '28px' }}>
            {tab === 'all' && <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 12px' }}>Songs</h3>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {mockSongs.map((s, i) => (
                <div key={s.title} style={{
                  display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px',
                  borderRadius: '8px', cursor: 'pointer',
                  background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
                }}>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex' }}>
                    <Play size={14} />
                  </button>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>{s.title}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{s.artist}</div>
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', minWidth: '40px' }}>{s.bpm} BPM</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', minWidth: '30px' }}>{s.key}</span>
                  <Heart size={14} color={s.fav ? '#7c3aed' : 'var(--text-muted)'} fill={s.fav ? '#7c3aed' : 'none'} />
                  <MoreHorizontal size={14} color="var(--text-muted)" />
                </div>
              ))}
            </div>
          </div>
        )}

        {(tab === 'all' || tab === 'albums') && (
          <div>
            {tab === 'all' && <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 12px' }}>Albums</h3>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px' }}>
              {mockAlbums.map(a => (
                <div key={a.title} style={{
                  background: 'var(--bg-card)', borderRadius: '12px', padding: '16px',
                  border: '1px solid var(--border)', cursor: 'pointer',
                }}>
                  <div style={{
                    width: '100%', aspectRatio: '1', borderRadius: '8px', marginBottom: '10px',
                    background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.15))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px',
                  }}>{a.img}</div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{a.title}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {a.artist} · {a.year} · {a.tracks} tracks
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
