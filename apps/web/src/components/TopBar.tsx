import type { ThemeMode } from '@acps/shared';
import { Moon, Sun, Search, Wifi, WifiOff, FolderPlus } from 'lucide-react';

interface TopBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  connectedCount: number;
  onNewProject: () => void;
}

export function TopBar({
  theme,
  onToggleTheme,
  searchQuery,
  onSearchChange,
  connectedCount,
  onNewProject
}: TopBarProps) {
  return (
    <header className="topbar">
      <div className="search-box">
        <Search size={15} />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari prompt di Library..."
          aria-label="Cari prompt"
        />
      </div>

      <div className="topbar-actions">
        <span className={`badge ${connectedCount > 0 ? 'ok' : 'warn'}`} title="Status koneksi penyedia AI di backend">
          {connectedCount > 0 ? <Wifi size={12} /> : <WifiOff size={12} />}
          {connectedCount > 0 ? `${connectedCount} AI Aktif` : 'Mode Offline'}
        </span>
        <button type="button" className="btn btn-gold" onClick={onNewProject}>
          <FolderPlus size={14} />
          <span>Proyek Baru</span>
        </button>
        <button type="button" className="btn" onClick={onToggleTheme} aria-label="Ganti tema">
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>
    </header>
  );
}
