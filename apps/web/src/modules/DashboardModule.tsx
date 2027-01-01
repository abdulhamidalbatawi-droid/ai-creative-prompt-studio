import type { AIProviderStatus, ModuleId, ProjectRecord, PromptRecord } from '@acps/shared';
import { Sparkles, BookOpen, Video, Library, FolderKanban, ArrowRight } from 'lucide-react';

interface DashboardModuleProps {
  prompts: PromptRecord[];
  projects: ProjectRecord[];
  providers: AIProviderStatus[];
  onNavigate: (id: ModuleId) => void;
}

const RECOMMENDED = [
  { id: 'prompt-architect' as ModuleId, title: 'Prompt Architect', desc: 'Bangun prompt 10 bagian mode Basic, Advanced, dan Expert.' },
  { id: 'scientific-studio' as ModuleId, title: 'Scientific Studio', desc: 'Prompt riset & kajian ilmiah dengan standar anti-fabrikasi sumber.' },
  { id: 'education-studio' as ModuleId, title: 'Education Studio', desc: 'Modul ajar, soal, dan mode Pemula / Menengah / Lanjutan.' },
  { id: 'video-studio' as ModuleId, title: 'Video Studio', desc: 'Storyboard generator per adegan + naskah narasi.' }
];

export function DashboardModule({ prompts, projects, providers, onNavigate }: DashboardModuleProps) {
  const configuredCount = providers.filter((p) => p.configured).length;
  const recentPrompts = prompts.slice(0, 4);
  const recentProjects = projects.slice(0, 3);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Pusat kerja prompt engineering, produksi konten ilmiah, pendidikan, dan multimedia secara offline maupun terhubung ke AI.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => onNavigate('prompt-architect')}>
          <Sparkles size={15} />
          Buat Prompt Baru
        </button>
      </div>

      <div className="grid-4" style={{ marginBottom: 16 }}>
        <div className="card">
          <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Total Prompt Tersimpan</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--accent-gold)' }}>{prompts.length}</div>
        </div>
        <div className="card">
          <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Proyek Aktif</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--status-ok)' }}>{projects.length}</div>
        </div>
        <div className="card">
          <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Modul Studio</div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>12</div>
        </div>
        <div className="card">
          <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Penyedia AI Terhubung</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: configuredCount > 0 ? 'var(--status-ok)' : 'var(--status-warn)' }}>
            {configuredCount}/{providers.length || 4}
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 16 }}>
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><BookOpen size={16} /> Modul Rekomendasi</h3>
          <div className="grid-2">
            {RECOMMENDED.map((item) => (
              <button
                key={item.id}
                type="button"
                className="btn"
                style={{ flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left', padding: 12 }}
                onClick={() => onNavigate(item.id)}
              >
                <strong style={{ color: 'var(--accent-gold)' }}>{item.title}</strong>
                <span style={{ fontSize: 11.5, color: 'var(--text-secondary)', fontWeight: 400 }}>{item.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><FolderKanban size={16} /> Proyek Terakhir</h3>
          {recentProjects.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Belum ada proyek. Mulai dari Project Manager.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {recentProjects.map((proj) => (
                <div key={proj.id} style={{ padding: 10, borderRadius: 8, background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontWeight: 600 }}>{proj.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>{proj.domain} • {proj.stages.filter((s) => s.status === 'done').length}/{proj.stages.length} tahap selesai</div>
                </div>
              ))}
            </div>
          )}
          <div style={{ marginTop: 10 }}>
            <button type="button" className="btn" onClick={() => onNavigate('project-manager')}>
              Buka Project Manager <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Library size={16} /> Prompt Terakhir</h3>
          {recentPrompts.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Belum ada prompt tersimpan. Buat prompt pertama Anda di Prompt Architect.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {recentPrompts.map((p) => (
                <div key={p.id} style={{ padding: 10, borderRadius: 8, background: 'var(--bg-input)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <strong>{p.title}</strong>
                    <span className="badge gold">{p.heuristicScore.average}/100</span>
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{p.category} • {p.mode.toUpperCase()}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Video size={16} /> Status Koneksi AI</h3>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 0 }}>
            Seluruh fitur pembuatan prompt lokal tetap berjalan 100% offline tanpa perlu API Key.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {providers.map((p) => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5 }}>
                <span>{p.displayName}</span>
                <span className={`badge ${p.configured ? 'ok' : 'warn'}`}>
                  {p.configured ? 'Terhubung' : 'Belum Terhubung'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
