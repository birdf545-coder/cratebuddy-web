import type { ChatMessage } from '@/lib/types/domain'

export const welcomeMessage: ChatMessage = {
  id: '0',
  role: 'assistant',
  content: "Welcome to Crate Buddy 🎛️\n\nI'm your AI DJ assistant. I can help you:\n\n• **Research** new tracks, labels, and artists\n• **Build playlists** by BPM, key, genre, or mood\n• **Find purchase links** across Beatport, Discogs, and Bandcamp\n• **Organize your library** and sync with Rekordbox\n\nWhat do you want to dig into today?",
  timestamp: new Date(),
}

export const chatSuggestions = [
  'Build a 130 BPM Dub Techno playlist',
  'What did Surgeon release in the last 3 months?',
  'Find harmonically compatible tracks for 6A',
  'Search Bandcamp for new Detroit Electro',
]
