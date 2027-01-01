import { useState, useMemo } from 'react';
import { buildStructuredPrompt, SCIENTIFIC_STANDARDS_BLOCK, ISLAMIC_DISCIPLINES, type AppLanguage, type ModuleId, type PromptMode } from '@acps/shared';
import { PromptOutputCard } from '../components/PromptOutputCard';

interface Props {
  onSave: (title: string, content: string, moduleId: ModuleId, category: string, mode: PromptMode, language: AppLanguage) => Promise<void>;
  onNotify: (msg: string) => void;
}

const DOC_TYPES = [
  'Artikel ilmiah', 'Makalah', 'Penelitian', 'Kajian akademik', 'Analisis literatur',
  'Literature review', 'Esai ilmiah', 'Buku referensi', 'Modul akademik',
  'Penjelasan teori', 'Analisis konsep', 'Kajian perbandingan pendapat'
];

export function ScientificStudioModule({ onSave, onNotify }: Props) {
  const [docType, setDocType] = useState(DOC_TYPES[0]);
  const [field, setField] = useState('Kajian Keilmuan & Humaniora');
  const [topic, setTopic] = useState('');
  const [objective, setObjective] = useState('');
  const [depth, setDepth] = useState('Mendalam (Akademik)');
  const [audience, setAudience] = useState('Mahasiswa & Peneliti');
  const [method, setMethod] = useState('Studi Kepustakaan (Library Research)');
  const [citation, setCitation] = useState('Chicago / Footnote');
  const [sources, setSources] = useState('');
  const [structure, setStructure] = useState('Abstrak, Pendahuluan, Tinjauan Pustaka, Pembahasan, Kesimpulan, Daftar Referensi');
  const [useIslamic, setUseIslamic] = useState(false);
  const [discipline, setDiscipline] = useState<string>(ISLAMIC_DISCIPLINES[3]);

  const content = useMemo(() => buildStructuredPrompt({
    role: `Peneliti & Penulis Akademik spesialis ${field}.`,
    objective: `Menyusun ${docType} berjudul/bertopik: ${topic || '[Isi Topik]'}.
Tujuan: ${objective || 'Menyajikan analisis objektif berbasis sumber yang dapat diverifikasi.'}`,
    context: `Target pembaca: ${audience} | Tingkat kedalaman: ${depth} | Metode: ${method} | Format sitasi: ${citation}.`,
    inputMaterials: sources || '[Masukkan daftar sumber primer/sekunder di sini]',
    instructions: `Gunakan struktur dokumen berikut:
${structure}

Pisahkan secara jelas fakta, pendapat ulama/pakar, dan hipotesis.`,
    workflow: '1. Verifikasi bahan yang diberikan.\n2. Susun outline logis.\n3. Kembangkan isi per bagian dengan penanda [PERLU VERIFIKASI] bila data belum lengkap.\n4. Audit seluruh kutipan.',
    outputFormat: `${docType} lengkap dengan sitasi ${citation}.`,
    constraints: SCIENTIFIC_STANDARDS_BLOCK,
    qualityRequirements: 'Bahasa baku akademik, argumentasi runtut, bebas klaim tanpa rujukan.',
    validationCriteria: 'Tidak ada nama penulis, nomor halaman, atau kutipan yang dikarang.',
    mode: 'expert',
    includeIslamicStandards: useIslamic,
    islamicDiscipline: discipline
  }), [docType, field, topic, objective, depth, audience, method, citation, sources, structure, useIslamic, discipline]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 02 — Scientific Content Studio</h1>
          <p className="page-subtitle">Perancangan prompt karya ilmiah dengan perlindungan anti-fabrikasi referensi dan pemisahan fakta vs hipotesis.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Pengaturan Konten Ilmiah</h3>
          <div className="grid-2">
            <div className="field"><label>Jenis Karya</label><select value={docType} onChange={(e) => setDocType(e.target.value)}>{DOC_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
            <div className="field"><label>Bidang Ilmu</label><input value={field} onChange={(e) => setField(e.target.value)} /></div>
          </div>
          <div className="field"><label>Topik Penelitian</label><input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Contoh: Perkembangan metode istinbath fikih..." /></div>
          <div className="field"><label>Tujuan Penulisan</label><textarea value={objective} onChange={(e) => setObjective(e.target.value)} /></div>
          <div className="grid-2">
            <div className="field"><label>Tingkat Kedalaman</label><input value={depth} onChange={(e) => setDepth(e.target.value)} /></div>
            <div className="field"><label>Target Pembaca</label><input value={audience} onChange={(e) => setAudience(e.target.value)} /></div>
          </div>
          <div className="grid-2">
            <div className="field"><label>Metode Penelitian</label><input value={method} onChange={(e) => setMethod(e.target.value)} /></div>
            <div className="field"><label>Format Sitasi</label><input value={citation} onChange={(e) => setCitation(e.target.value)} /></div>
          </div>
          <div className="field"><label>Sumber Referensi Pengguna</label><textarea value={sources} onChange={(e) => setSources(e.target.value)} placeholder="Cantumkan buku/jurnal yang benar-benar Anda miliki..." /></div>
          <div className="field"><label>Struktur Dokumen</label><textarea value={structure} onChange={(e) => setStructure(e.target.value)} /></div>
          <div className="field">
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" style={{ width: 'auto' }} checked={useIslamic} onChange={(e) => setUseIslamic(e.target.checked)} />
              Sertakan Standar Kajian Keilmuan Islam
            </label>
          </div>
          {useIslamic && (
            <div className="field"><label>Cabang Ilmu Islam</label><select value={discipline} onChange={(e) => setDiscipline(e.target.value)}>{ISLAMIC_DISCIPLINES.map((d) => <option key={d}>{d}</option>)}</select></div>
          )}
        </div>

        <PromptOutputCard
          title={`${docType}: ${topic || 'Baru'}`}
          content={content}
          moduleId="scientific-studio"
          category="Scientific Studio"
          mode="expert"
          onSave={onSave}
          onNotify={onNotify}
        />
      </div>
    </div>
  );
}
