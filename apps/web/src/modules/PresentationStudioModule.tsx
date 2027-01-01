import { useState, useMemo } from 'react';
import type { AppLanguage, ModuleId, PromptMode } from '@acps/shared';
import { PromptOutputCard } from '../components/PromptOutputCard';

interface Props {
  onSave: (title: string, content: string, moduleId: ModuleId, category: string, mode: PromptMode, language: AppLanguage) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function PresentationStudioModule({ onSave, onNotify }: Props) {
  const [title, setTitle] = useState('Presentasi Seminar Pendidikan');
  const [presType, setPresType] = useState('Presentasi pendidikan');
  const [slideCount, setSlideCount] = useState('10');
  const [style, setStyle] = useState('Academic Modern');
  const [outline, setOutline] = useState('');

  const content = useMemo(
    () =>
      `# PRESENTATION DECK PROMPT
Judul: ${title}
Jenis: ${presType} | Jumlah Slide: ${slideCount} | Gaya Desain: ${style}

# POIN UTAMA / OUTLINE
${outline || '[Masukkan topik atau urutan materi presentasi]'}

# FORMAT OUTPUT PER SLIDE
Untuk setiap slide cantumkan:
1. Judul slide
2. Isi ringkas slide (maks. 3–5 poin)
3. Catatan pembicara (speaker notes)
4. Arahan visual / diagram / grafik
5. Referensi (tandai [PERLU VERIFIKASI] bila sumber belum diberikan)`,
    [title, presType, slideCount, style, outline]
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 10 — Presentation Studio</h1>
          <p className="page-subtitle">Susun prompt presentasi ilmiah, kuliah, seminar, dakwah, dan pelatihan.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Pengaturan Presentasi</h3>
          <div className="field"><label>Judul Presentasi</label><input value={title} onChange={(e) => setTitle(e.target.value)} /></div>
          <div className="grid-2">
            <div className="field">
              <label>Jenis</label>
              <select value={presType} onChange={(e) => setPresType(e.target.value)}>
                {['Presentasi ilmiah', 'Presentasi pendidikan', 'Seminar', 'Pelatihan', 'Kuliah', 'Materi dakwah', 'Presentasi bisnis'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="field"><label>Jumlah Slide</label><input value={slideCount} onChange={(e) => setSlideCount(e.target.value)} /></div>
          </div>
          <div className="field"><label>Gaya Desain</label><input value={style} onChange={(e) => setStyle(e.target.value)} /></div>
          <div className="field"><label>Kerangka / Catatan Materi</label><textarea value={outline} onChange={(e) => setOutline(e.target.value)} /></div>
        </div>

        <PromptOutputCard title={title} content={content} moduleId="presentation-studio" category="Presentation Studio" mode="advanced" onSave={onSave} onNotify={onNotify} />
      </div>
    </div>
  );
}
