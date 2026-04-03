export type AppView = 'chat' | 'dashboard' | 'collection' | 'playlists' | 'favorites' | 'purchases' | 'recovery'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface Artist {
  id?: string
  name: string
  genre?: string
  tracks?: number
  image?: string
}

export interface Album {
  id?: string
  title: string
  artist: string
  year?: number
  tracks?: number
  image?: string
}

export interface Track {
  id?: string
  title: string
  artist: string
  bpm?: number | string
  key?: string
  genre?: string
  added?: string
  favorite?: boolean
  label?: string
  format?: string
  source?: string
  price?: string
}

export interface Playlist {
  id?: string
  name: string
  tracks: number
  duration?: string
  bpm?: string
  key?: string
  updated?: string
  tag?: string
}

export interface Favorite {
  id?: string
  artist: string
  title: string
  label?: string
  bpm?: string
  key?: string
  genre?: string
  likedAt?: string
}

export interface Purchase {
  id?: string | number
  artist: string
  title: string
  label?: string
  format?: string
  price?: string
  source?: string
  url?: string
  status?: 'pending' | 'purchased'
  bpm?: string
  key?: string
}

export interface BackupRecord {
  id: string | number
  date: string
  tracks: number
  size: string
  status: 'complete' | 'pending' | 'failed'
  auto: boolean
}
