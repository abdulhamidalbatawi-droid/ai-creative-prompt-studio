import { useState, useMemo } from 'react';
import type { AppLanguage, ModuleId, PromptMode } from '@acps/shared';
import { PromptOutputCard } from '../components/PromptOutputCard';

interface Props {
  onSave: (title: string, content: string, moduleId: ModuleId, category: string, mode: PromptMode, language: AppLanguage) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function InfographicStudioModule({ onSave, onNotify }: Props) {
  const [title, setTitle] = useState('Infografis Konsep Dasar');
  const [type, setType] = useState('Infografis pendidikan');
  const [sections, setSections] = useState('4');
  const [info, setInfo] = useState('');
  const [layout, setLayout] = useState('Grid vertikal terhierarki dengan ruang kosong lapang');
  const [colors, setColors] = useState('Emerald Green, Warm Ivory, Gold Accent');
  const [ratio, setRatio] = useState('4:5');

  const content = useMemo(
    () =>
      `# INFOGRAPHIC DESIGN PROMPT
Judul: ${title}
Jenis: ${type} | Jumlah Bagian: ${sections} | Rasio: ${ratio}
Layout & Hierarki: ${layout}
Palet Warna: ${colors}

# ISI INFORMASI
${info || '[Masukkan poin-poin informasi yang akan divisualisasikan]'}

# STANDAR KETERBACAAN & AKURASI
- Informasi tersusun logis, tidak bertumpuk, dan mudah dibaca pada layar ponsel.
- Gunakan ikon fungsional sederhana dan konsisten.
- Jangan mengubah substansi data ilmiah demi estetika visual.`,
    [title, type, sections, info, layout, colors, ratio]
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 06 — Infographic Studio</h1>
          <p className="page-subtitle">Rancang prompt infografis, flowchart, timeline, mind map, dan bagan belajar yang bersih.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Pengaturan Infografis</h3>
          <div className="field"><label>Judul Infografis</label><input value={title} onChange={(e) => setTitle(e.target.value)} /></div>
          <div className="grid-2">
            <div className="field">
              <label>Jenis Visual</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                {['Infografis pendidikan', 'Infografis ilmiah', 'Diagram', 'Flowchart', 'Mind map', 'Timeline', 'Perbandingan', 'Struktur organisasi', 'Peta konsep', 'Bagan pembelajaran', 'Tabel visual'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="field"><label>Jumlah Bagian</label><input value={sections} onChange={(e) => setSections(e.target.value)} /></div>
          </div>
          <div className="field"><label>Isi Informasi</label><textarea value={info} onChange={(e) => setInfo(e.target.value)} placeholder="Masukkan data, poin utama, atau langkah..." /></div>
          <div className="field"><label>Layout</label><input value={layout} onChange={(e) => setLayout(e.target.value)} /></div>
          <div className="grid-2">
            <div className="field"><label>Warna</label><input value={colors} onChange={(e) => setColors(e.target.value)} /></div>
            <div className="field"><label>Rasio</label><select value={ratio} onChange={(e) => setRatio(e.target.value)}><option>4:5</option><option>9:16</option><option>16:9</option><option>1:1</option></select></div>
          </div>
        </div>

        <PromptOutputCard title={title} content={content} moduleId="infographic-studio" category="Infographic Studio" mode="advanced" onSave={onSave} onNotify={onNotify} />
      </div>
    </div>
  );
}
