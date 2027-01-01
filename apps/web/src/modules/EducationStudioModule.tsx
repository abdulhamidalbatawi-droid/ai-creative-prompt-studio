import { useState, useMemo } from 'react';
import { buildStructuredPrompt, type AppLanguage, type ModuleId, type PromptMode } from '@acps/shared';
import { PromptOutputCard } from '../components/PromptOutputCard';

interface Props {
  onSave: (title: string, content: string, moduleId: ModuleId, category: string, mode: PromptMode, language: AppLanguage) => Promise<void>;
  onNotify: (msg: string) => void;
}

const MODE_GUIDE = {
  PEMULA: 'Gunakan bahasa sederhana, bertahap, analogi dekat keseharian, dan hindari istilah teknis tanpa definisi.',
  MENENGAH: 'Gunakan penjelasan sistematis dilengkapi contoh terapan, perbandingan ringan, dan latihan.',
  LANJUTAN: 'Gunakan analisis mendalam dengan terminologi ilmiah presisi, nuansa kaidah, dan studi kasus.'
};

export function EducationStudioModule({ onSave, onNotify }: Props) {
  const [eduMode, setEduMode] = useState<'PEMULA' | 'MENENGAH' | 'LANJUTAN'>('PEMULA');
  const [contentType, setContentType] = useState('Modul pembelajaran');
  const [level, setLevel] = useState('Santri / Pelajar Menengah');
  const [subject, setSubject] = useState('Bahasa Arab (Nahwu & Sharaf)');
  const [topic, setTopic] = useState('');
  const [goal, setGoal] = useState('');
  const [questionCount, setQuestionCount] = useState('10');
  const [questionForm, setQuestionForm] = useState('Pilihan Ganda + Essay');

  const content = useMemo(() => buildStructuredPrompt({
    role: 'Desainer Pembelajaran & Pendidik Spesialis Materi Bertingkat.',
    objective: `Buat ${contentType} untuk mata pelajaran ${subject} dengan topik: ${topic || '[Isi Topik]'}.`,
    context: `Mode Belajar: MODE ${eduMode} | Jenjang: ${level} | Tujuan Pembelajaran: ${goal || '[Isi Capaian]'}.`,
    inputMaterials: 'Gunakan materi yang diberikan pengguna; bila ada ibarat/teks sumber Arab, pisahkan teks asli, terjemahan, dan penjelasan.',
    instructions: `${MODE_GUIDE[eduMode]}
Sertakan evaluasi sejumlah ${questionCount} soal (${questionForm}) lengkap dengan kunci jawaban dan rubrik penilaian.`,
    workflow: '1. Peta tujuan belajar.\n2. Uraian materi bertahap.\n3. Contoh soal & pembahasan.\n4. Bank soal & rubrik penilaian.',
    outputFormat: 'Bagian Materi, Ringkasan Poin Kunci, Contoh, Soal Latihan, Kunci Jawaban, dan Rubrik.',
    constraints: 'Sesuaikan tingkat kesulitan dengan Mode yang dipilih. Jangan mengarang dalil atau kaidah yang tidak berdasar.',
    qualityRequirements: 'Mudah dipahami, sistematis, dan siap dipakai mengajar.',
    validationCriteria: 'Setiap soal selaras dengan tujuan pembelajaran yang dinyatakan.',
    mode: eduMode === 'LANJUTAN' ? 'expert' : 'advanced'
  }), [eduMode, contentType, level, subject, topic, goal, questionCount, questionForm]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 03 — Educational Studio</h1>
          <p className="page-subtitle">Perancangan modul, silabus, lembar kerja, soal, dan rubrik dengan Mode Pemula, Menengah, & Lanjutan.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Pengaturan Pembelajaran</h3>
          <div className="btn-row" style={{ marginBottom: 12 }}>
            {(['PEMULA', 'MENENGAH', 'LANJUTAN'] as const).map((m) => (
              <button
                key={m}
                type="button"
                className={`btn ${eduMode === m ? 'btn-gold' : ''}`}
                onClick={() => setEduMode(m)}
              >
                Mode {m}
              </button>
            ))}
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 0 }}>{MODE_GUIDE[eduMode]}</p>

          <div className="grid-2">
            <div className="field">
              <label>Jenis Konten</label>
              <select value={contentType} onChange={(e) => setContentType(e.target.value)}>
                {['Modul pembelajaran', 'Materi pelajaran', 'Rencana pembelajaran', 'Silabus', 'Kurikulum', 'Buku ajar', 'Lembar kerja', 'Bank soal & evaluasi', 'Penjelasan konsep sulit'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="field"><label>Jenjang Pendidikan</label><input value={level} onChange={(e) => setLevel(e.target.value)} /></div>
          </div>
          <div className="field"><label>Bidang Ilmu</label><input value={subject} onChange={(e) => setSubject(e.target.value)} /></div>
          <div className="field"><label>Topik Materi</label><input value={topic} onChange={(e) => setTopic(e.target.value)} /></div>
          <div className="field"><label>Tujuan Pembelajaran</label><textarea value={goal} onChange={(e) => setGoal(e.target.value)} /></div>
          <div className="grid-2">
            <div className="field"><label>Jumlah Soal</label><input value={questionCount} onChange={(e) => setQuestionCount(e.target.value)} /></div>
            <div className="field"><label>Bentuk Soal</label><input value={questionForm} onChange={(e) => setQuestionForm(e.target.value)} /></div>
          </div>
        </div>

        <PromptOutputCard
          title={`${contentType}: ${topic || subject}`}
          content={content}
          moduleId="education-studio"
          category="Education Studio"
          mode={eduMode === 'LANJUTAN' ? 'expert' : 'advanced'}
          onSave={onSave}
          onNotify={onNotify}
        />
      </div>
    </div>
  );
}
