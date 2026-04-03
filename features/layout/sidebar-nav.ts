import { CloudUpload, Heart, LayoutDashboard, Library, ListMusic, MessageCircle, ShoppingCart } from 'lucide-react'
import type { AppView } from '@/lib/types/domain'

export const navItems: Array<{ id: AppView; label: string; href: string; icon: any }> = [
  { id: 'chat', label: 'Chat', href: '/chat', icon: MessageCircle },
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { id: 'collection', label: 'My Collection', href: '/collection', icon: Library },
  { id: 'playlists', label: 'Playlists', href: '/playlists', icon: ListMusic },
  { id: 'purchases', label: 'Purchases', href: '/purchases', icon: ShoppingCart },
  { id: 'favorites', label: 'Favorites', href: '/favorites', icon: Heart },
  { id: 'recovery', label: 'Recovery', href: '/recovery', icon: CloudUpload },
]
