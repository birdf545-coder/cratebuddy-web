'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import ChatView from '@/components/ChatView'
import DashboardView from '@/components/DashboardView'
import PlaylistsView from '@/components/PlaylistsView'
import PurchasesView from '@/components/PurchasesView'
import FavoritesView from '@/components/FavoritesView'
import CollectionView from '@/components/CollectionView'
import RecoveryView from '@/components/RecoveryView'

export type View = 'chat' | 'dashboard' | 'playlists' | 'purchases' | 'favorites' | 'collection' | 'recovery'

export default function Home() {
  const [activeView, setActiveView] = useState<View>('chat')

  const renderView = () => {
    switch (activeView) {
      case 'chat': return <ChatView />
      case 'dashboard': return <DashboardView />
      case 'playlists': return <PlaylistsView />
      case 'purchases': return <PurchasesView />
      case 'favorites': return <FavoritesView />
      case 'collection': return <CollectionView />
      case 'recovery': return <RecoveryView />
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-main)' }}>
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', paddingBottom: 'var(--mobile-nav-height, 0)' }}>
        {renderView()}
      </main>
      <style>{`
        @media (max-width: 640px) {
          :root { --mobile-nav-height: 64px; }
        }
      `}</style>
    </div>
  )
}
