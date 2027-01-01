import { useState } from 'react';
import type { ProjectRecord, ProjectStage } from '@acps/shared';
import { Plus } from 'lucide-react';

interface Props {
  projects: ProjectRecord[];
  onAddProject: (title: string, domain: string) => Promise<void>;
  onUpdateStage: (projectId: string, stageId: string, status: ProjectStage['status']) => Promise<void>;
}

export function ProjectManagerModule({ projects, onAddProject, onUpdateStage }: Props) {
  const [title, setTitle] = useState('');
  const [domain, setDomain] = useState('Video Edukasi & Fikih');

  const handleCreate = async () => {
    if (!title.trim()) return;
    await onAddProject(title.trim(), domain.trim());
    setTitle('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Project Manager</h1>
          <p className="page-subtitle">Alur kerja terpadu 9 tahap per proyek (riset, kerangka, naskah, storyboard, visual, audio, penyuntingan, pemeriksaan).</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3>Proyek Baru</h3>
        <div className="grid-2">
          <div className="field"><label>Judul Proyek</label><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contoh: Seri Infografis Balaghah Ilmu Bayan" /></div>
          <div className="field"><label>Bidang</label><input value={domain} onChange={(e) => setDomain(e.target.value)} /></div>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleCreate}><Plus size={14} /> Buat Proyek</button>
      </div>

      {projects.map((proj) => (
        <div key={proj.id} className="card" style={{ marginBottom: 16 }}>
          <h3 style={{ marginBottom: 4 }}>{proj.title}</h3>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 0 }}>{proj.domain} — {proj.summary}</p>
          <div className="grid-3">
            {proj.stages.map((stage) => (
              <div key={stage.id} style={{ padding: 10, borderRadius: 8, background: 'var(--bg-input)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontWeight: 600, fontSize: 12.5, marginBottom: 6 }}>{stage.title}</div>
                <select
                  value={stage.status}
                  onChange={(e) => onUpdateStage(proj.id, stage.id, e.target.value as ProjectStage['status'])}
                  style={{ width: '100%', padding: '5px 8px', borderRadius: 6, background: 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
                >
                  <option value="todo">Belum Mulai</option>
                  <option value="in_progress">Dikerjakan</option>
                  <option value="review">Pemeriksaan</option>
                  <option value="done">Selesai</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
