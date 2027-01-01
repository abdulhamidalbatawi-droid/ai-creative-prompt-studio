import { ARABIC_FONTS, LATIN_FONTS, type AIProviderStatus, type AppSettings } from '@acps/shared';
import { RefreshCw } from 'lucide-react';

interface Props {
  settings: AppSettings;
  providers: AIProviderStatus[];
  onSaveSettings: (next: AppSettings) => Promise<void>;
  onRefreshProviders: () => Promise<void>;
}

export function SettingsModule({ settings, providers, onSaveSettings, onRefreshProviders }: Props) {
  const update = (patch: Partial<AppSettings>) => {
    void onSaveSettings({ ...settings, ...patch, updatedAt: new Date().toISOString() });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Preferensi default aplikasi, tema, tipografi, koneksi backend AI, dan privasi.</p>
        </div>
        <button type="button" className="btn" onClick={onRefreshProviders}>
          <RefreshCw size={14} /> Cek Status Server AI
        </button>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Tampilan & Tipografi Default</h3>
          <div className="grid-2">
            <div className="field">
              <label>Tema</label>
              <select value={settings.theme} onChange={(e) => update({ theme: e.target.value as AppSettings['theme'] })}>
                <option value="dark">Dark Mode (Deep Emerald & Gold)</option>
                <option value="light">Light Mode (Warm Ivory & Emerald)</option>
              </select>
            </div>
            <div className="field">
              <label>Bahasa Antarmuka</label>
              <select value={settings.language} onChange={(e) => update({ language: e.target.value as AppSettings['language'] })}>
                <option value="id">Indonesia</option>
                <option value="ar">العربية</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>
          <div className="grid-2">
            <div className="field">
              <label>Font Arab Default</label>
              <select value={settings.defaultArabicFont} onChange={(e) => update({ defaultArabicFont: e.target.value })}>
                {ARABIC_FONTS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Font Latin Default</label>
              <select value={settings.defaultLatinFont} onChange={(e) => update({ defaultLatinFont: e.target.value })}>
                {LATIN_FONTS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Koneksi Backend & Keamanan</h3>
          <div className="field">
            <label>URL Backend REST API</label>
            <input value={settings.backendUrl} onChange={(e) => update({ backendUrl: e.target.value })} />
          </div>
          <div className="field">
            <label>Timeout Permintaan (ms)</label>
            <input type="number" min={5000} max={60000} value={settings.requestTimeoutMs} onChange={(e) => update({ requestTimeoutMs: Number(e.target.value) })} />
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            API Key <strong>tidak pernah</strong> disimpan di frontend/browser. Kelola kunci hanya di file <code>apps/server/.env</code>.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
            {providers.map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span>{p.displayName}</span>
                <span className={`badge ${p.configured ? 'ok' : 'warn'}`}>{p.configured ? 'Terhubung' : 'Belum Terhubung'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
