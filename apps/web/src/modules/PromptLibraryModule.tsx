import { useState } from 'react';
import type { PromptRecord } from '@acps/shared';
import { Star, Trash2, Copy, Download, Upload } from 'lucide-react';
import { copyTextSafe, downloadFile } from '../services/exportService';
import { exportFullBackupJson, restoreFullBackupJson } from '../db/localDb';

interface Props {
  prompts: PromptRecord[];
  searchQuery: string;
  onToggleFavorite: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onReload: () => Promise<void>;
  onNotify: (msg: string) => void;
}

export function PromptLibraryModule({ prompts, searchQuery, onToggleFavorite, onDelete, onReload, onNotify }: Props) {
  const [onlyFav, setOnlyFav] = useState(false);
  const [restoreText, setRestoreText] = useState('');
  const [showRestore, setShowRestore] = useState(false);

  const filtered = prompts.filter((p) => {
    if (onlyFav && !p.isFavorite) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
  });

  const handleBackupCopy = async () => {
    const json = await exportFullBackupJson();
    const ok = await copyTextSafe(json);
    onNotify(ok ? 'Backup JSON disalin ke clipboard (aman untuk Android WebView).' : 'Gagal menyalin backup.');
  };

  const handleBackupDownload = async () => {
    const json = await exportFullBackupJson();
    downloadFile('acps-backup.json', json, 'application/json');
    onNotify('Mengunduh backup JSON.');
  };

  const handleRestore = async () => {
    try {
      const count = await restoreFullBackupJson(restoreText);
      await onReload();
      setShowRestore(false);
      setRestoreText('');
      onNotify(`Restore berhasil (${count} prompt dipulihkan).`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Restore gagal.');
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 12 — Prompt Library</h1>
          <p className="page-subtitle">Kelola koleksi prompt, favorit, pencarian, ekspor, serta backup/restore JSON & clipboard.</p>
        </div>
        <div className="btn-row">
          <button type="button" className={`btn ${onlyFav ? 'btn-gold' : ''}`} onClick={() => setOnlyFav((v) => !v)}>
            <Star size={14} /> Favorit
          </button>
          <button type="button" className="btn" onClick={handleBackupCopy}><Copy size={14} /> Backup Clipboard</button>
          <button type="button" className="btn" onClick={handleBackupDownload}><Download size={14} /> Backup .JSON</button>
          <button type="button" className="btn btn-primary" onClick={() => setShowRestore((v) => !v)}><Upload size={14} /> Restore</button>
        </div>
      </div>

      {showRestore && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3>Restore Backup JSON</h3>
          <div className="field">
            <label>Tempel isi file JSON backup</label>
            <textarea value={restoreText} onChange={(e) => setRestoreText(e.target.value)} />
          </div>
          <button type="button" className="btn btn-primary" onClick={handleRestore}>Jalankan Restore</button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="card" style={{ color: 'var(--text-muted)' }}>
          Belum ada prompt yang cocok. Simpan prompt dari salah satu modul studio.
        </div>
      ) : (
        <div className="grid-2">
          {filtered.map((p) => (
            <div key={p.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div>
                  <h3 style={{ margin: 0 }}>{p.title}</h3>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{p.category} • {p.mode.toUpperCase()} • Skor heuristik {p.heuristicScore.average}/100</div>
                </div>
                <button type="button" className="btn" onClick={() => onToggleFavorite(p.id)} aria-label="Favorit">
                  <Star size={14} fill={p.isFavorite ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="prompt-preview" style={{ maxHeight: 160, marginTop: 10 }}>{p.content}</div>
              <div className="btn-row" style={{ marginTop: 10 }}>
                <button type="button" className="btn" onClick={async () => { await copyTextSafe(p.content); onNotify('Prompt disalin.'); }}>
                  <Copy size={13} /> Salin
                </button>
                <button type="button" className="btn btn-danger" onClick={() => onDelete(p.id)}>
                  <Trash2 size={13} /> Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
