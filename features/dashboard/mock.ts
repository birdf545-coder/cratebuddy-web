import { Clock, Disc3, Heart, ListMusic, Music2, ShoppingCart, TrendingUp } from 'lucide-react'

export const stats = [
  { label: 'Total Tracks', value: '2,341', icon: Music2, color: '#7c3aed', change: '+48 this week' },
  { label: 'Playlists', value: '24', icon: ListMusic, color: '#06b6d4', change: '3 new' },
  { label: 'Purchase Queue', value: '17', icon: ShoppingCart, color: '#f59e0b', change: '$340 est.' },
  { label: 'Favorites', value: '186', icon: Heart, color: '#ec4899', change: '+12 this week' },
]

export const recentActivity = [
  { action: 'Playlist created', detail: 'Peak Hour Set 130-135 BPM', time: '2h ago', icon: ListMusic, color: '#06b6d4' },
  { action: 'Track added to favorites', detail: 'Surgeon — Magneze', time: '3h ago', icon: Heart, color: '#ec4899' },
  { action: 'Purchase link saved', detail: 'Blawan — Woke Up Right Handed (Vinyl)', time: '5h ago', icon: ShoppingCart, color: '#f59e0b' },
  { action: 'Library synced', detail: 'Rekordbox XML updated', time: '1d ago', icon: Disc3, color: '#7c3aed' },
  { action: 'Research completed', detail: 'Tresor label — 8 new releases found', time: '2d ago', icon: TrendingUp, color: '#22c55e' },
]

export const topGenres = [
  { name: 'Techno', count: 842, pct: 36 },
  { name: 'Dub Techno', count: 421, pct: 18 },
  { name: 'Industrial Techno', count: 305, pct: 13 },
  { name: 'Electro', count: 268, pct: 11 },
  { name: 'Other', count: 505, pct: 22 },
]

export const genreColors = ['#7c3aed', '#06b6d4', '#ec4899', '#f59e0b', '#44445a']
