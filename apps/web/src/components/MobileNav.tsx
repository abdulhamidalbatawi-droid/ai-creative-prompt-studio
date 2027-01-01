import { useState } from 'react';
import type { ModuleId } from '@acps/shared';
import { LayoutDashboard, Sparkles, Library, FolderKanban, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from './navItems';

interface MobileNavProps {
  active: ModuleId;
  onSelect: (id: ModuleId) => void;
}

export function MobileNav({ active, onSelect }: MobileNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const pick = (id: ModuleId) => {
    onSelect(id);
    setDrawerOpen(false);
  };

  return (
    <>
      <nav className="mobile-nav" aria-label="Navigasi Bawah Android">
        <button type="button" className={active === 'dashboard' ? 'active' : ''} onClick={() => pick('dashboard')}>
          <LayoutDashboard size={18} />
          <span>Beranda</span>
        </button>
        <button type="button" className={active === 'prompt-architect' ? 'active' : ''} onClick={() => pick('prompt-architect')}>
          <Sparkles size={18} />
          <span>Architect</span>
        </button>
        <button type="button" className={active === 'prompt-library' ? 'active' : ''} onClick={() => pick('prompt-library')}>
          <Library size={18} />
          <span>Library</span>
        </button>
        <button type="button" className={active === 'project-manager' ? 'active' : ''} onClick={() => pick('project-manager')}>
          <FolderKanban size={18} />
          <span>Proyek</span>
        </button>
        <button type="button" onClick={() => setDrawerOpen(true)}>
          <Menu size={18} />
          <span>Modul</span>
        </button>
      </nav>

      {drawerOpen && (
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <strong>Semua Modul</strong>
              <button type="button" className="btn" onClick={() => setDrawerOpen(false)} aria-label="Tutup menu">
                <X size={16} />
              </button>
            </div>
            <div className="nav-group">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${active === item.id ? 'active' : ''}`}
                  onClick={() => pick(item.id)}
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
