import type { BackupRecord } from '@/lib/types/domain'

export const backups: BackupRecord[] = [
  { id: 1, date: 'Mar 29, 2026 · 8:14 PM', tracks: 166, size: '2.4 GB', status: 'complete', auto: true },
  { id: 2, date: 'Mar 22, 2026 · 8:00 PM', tracks: 152, size: '2.1 GB', status: 'complete', auto: true },
  { id: 3, date: 'Mar 15, 2026 · 8:00 PM', tracks: 148, size: '2.0 GB', status: 'complete', auto: true },
  { id: 4, date: 'Mar 8, 2026 · 3:42 PM', tracks: 134, size: '1.8 GB', status: 'complete', auto: false },
]
