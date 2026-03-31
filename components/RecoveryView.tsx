'use client'

import { CloudUpload, Download, Shield, Clock, CheckCircle2, AlertTriangle, HardDrive, RefreshCw } from 'lucide-react'
import { useState } from 'react'

const backups = [
  { id: 1, date: 'Mar 29, 2026 · 8:14 PM', tracks: 166, size: '2.4 GB', status: 'complete' as const, auto: true },
  { id: 2, date: 'Mar 22, 2026 · 8:00 PM', tracks: 152, size: '2.1 GB', status: 'complete' as const, auto: true },
  { id: 3, date: 'Mar 15, 2026 · 8:00 PM', tracks: 148, size: '2.0 GB', status: 'complete' as const, auto: true },
  { id: 4, date: 'Mar 8, 2026 · 3:42 PM', tracks: 134, size: '1.8 GB', status: 'complete' as const, auto: false },
]

export default function RecoveryView() {
  const [autoBackup, setAutoBackup] = useState(true)

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '24px 28px 20px', borderBottom: '1px solid var(--border)' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
          Recovery
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
          Backup and restore your music collection
        </p>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '20px 28px' }}>
        {/* Status Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(6,182,212,0.08))',
          borderRadius: '14px', padding: '20px 24px', marginBottom: '24px',
          border: '1px solid rgba(124,58,237,0.15)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Shield size={22} color="white" />
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Collection Protected
                  <CheckCircle2 size={16} color="#22c55e" />
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Last backup: 14 minutes ago · 166 tracks · 2.4 GB
                </div>
              </div>
            </div>
            <button style={{
              padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', color: 'white',
              fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px',
            }}>
              <CloudUpload size={15} /> Backup Now
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '28px' }}>
          <div style={{
            background: 'var(--bg-card)', borderRadius: '12px', padding: '18px',
            border: '1px solid var(--border)', cursor: 'pointer',
          }}>
            <Download size={20} color="#7c3aed" style={{ marginBottom: '8px' }} />
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>Restore Collection</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Restore from a previous backup point
            </div>
          </div>
          <div style={{
            background: 'var(--bg-card)', borderRadius: '12px', padding: '18px',
            border: '1px solid var(--border)', cursor: 'pointer',
          }}>
            <HardDrive size={20} color="#06b6d4" style={{ marginBottom: '8px' }} />
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>Export Library</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Download your full collection as ZIP
            </div>
          </div>
          <div style={{
            background: 'var(--bg-card)', borderRadius: '12px', padding: '18px',
            border: '1px solid var(--border)', cursor: 'pointer',
          }}>
            <RefreshCw size={20} color="#f59e0b" style={{ marginBottom: '8px' }} />
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>Sync Devices</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Sync collection across your devices
            </div>
          </div>
        </div>

        {/* Auto Backup Toggle */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'var(--bg-card)', borderRadius: '10px', padding: '14px 18px',
          border: '1px solid var(--border)', marginBottom: '20px',
        }}>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>Auto Backup</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Weekly automatic backups every Sunday 8 PM</div>
          </div>
          <button
            onClick={() => setAutoBackup(!autoBackup)}
            style={{
              width: '44px', height: '24px', borderRadius: '12px', border: 'none', cursor: 'pointer',
              background: autoBackup ? '#7c3aed' : 'var(--border)',
              position: 'relative', transition: 'background 0.2s',
            }}
          >
            <div style={{
              width: '18px', height: '18px', borderRadius: '50%', background: 'white',
              position: 'absolute', top: '3px',
              left: autoBackup ? '23px' : '3px',
              transition: 'left 0.2s',
            }} />
          </button>
        </div>

        {/* Backup History */}
        <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 12px' }}>
          Backup History
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {backups.map(b => (
            <div key={b.id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              background: 'var(--bg-card)', borderRadius: '10px', padding: '14px 18px',
              border: '1px solid var(--border)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '8px',
                  background: 'rgba(124,58,237,0.1)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Clock size={16} color="#7c3aed" />
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>
                    {b.date}
                    {b.auto && <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginLeft: '8px', background: 'rgba(124,58,237,0.1)', padding: '2px 6px', borderRadius: '4px' }}>Auto</span>}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {b.tracks} tracks · {b.size}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CheckCircle2 size={14} color="#22c55e" />
                <button style={{
                  padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border)',
                  background: 'transparent', color: 'var(--text-secondary)', fontSize: '12px',
                  cursor: 'pointer',
                }}>
                  Restore
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
