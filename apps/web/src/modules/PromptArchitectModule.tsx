import { useState, useMemo } from 'react';
import {
  buildStructuredPrompt,
  ISLAMIC_DISCIPLINES,
  type AppLanguage,
  type ModuleId,
  type PromptMode
} from '@acps/shared';
import { PromptOutputCard } from '../components/PromptOutputCard';

interface Props {
  onSave: (title: string, content: string, moduleId: ModuleId, category: string, mode: PromptMode, language: AppLanguage) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function PromptArchitectModule({ onSave, onNotify }: Props) {
  const [title, setTitle] = useState('Prompt Terstruktur Baru');
  const [mode, setMode] = useState<PromptMode>('advanced');
  const [language, setLanguage] = useState<AppLanguage>('id');
  const [targetModel, setTargetModel] = useState('Umum (Multi-Model)');
  const [role, setRole] = useState('Senior Prompt Engineer & Asisten Riset');
  const [objective, setObjective] = useState('');
  const [context, setContext] = useState('');
  const [inputMaterials, setInputMaterials] = useState('');
  const [instructions, setInstructions] = useState('');
  const [workflow, setWorkflow] = useState('');
  const [outputFormat, setOutputFormat] = useState('Gunakan heading bernomor, tabel perbandingan jika relevan, dan poin ringkas.');
  const [constraints, setConstraints] = useState('Jangan mengarang fakta atau sumber. Tandai data yang belum pasti.');
  const [qualityRequirements, setQualityRequirements] = useState('Jelas, terstruktur, tidak ambigu, dan siap dipakai ulang.');
  const [validationCriteria, setValidationCriteria] = useState('Semua bagian terisi sesuai instruksi tanpa kontradiksi.');
  const [includeIslamicStandards, setIncludeIslamicStandards] = useState(false);
  const [islamicDiscipline, setIslamicDiscipline] = useState<string>(ISLAMIC_DISCIPLINES[0]);

  const generated = useMemo(
    () =>
      buildStructuredPrompt({
        role,
        objective,
        context,
        inputMaterials,
        instructions,
        workflow,
        outputFormat,
        constraints,
        qualityRequirements,
        validationCriteria,
        mode,
        language,
        targetModel,
        includeIslamicStandards,
        islamicDiscipline
      }),
    [role, objective, context, inputMaterials, instructions, workflow, outputFormat, constraints, qualityRequirements, validationCriteria, mode, language, targetModel, includeIslamicStandards, islamicDiscipline]
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 01 — Prompt Architect</h1>
          <p className="page-subtitle">Ubah ide sederhana menjadi prompt profesional 10 komponen untuk berbagai model AI.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Konfigurasi Prompt</h3>
          <div className="field">
            <label>Judul Prompt</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="grid-3">
            <div className="field">
              <label>Mode</label>
              <select value={mode} onChange={(e) => setMode(e.target.value as PromptMode)}>
                <option value="basic">Basic</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>
            </div>
            <div className="field">
              <label>Bahasa</label>
              <select value={language} onChange={(e) => setLanguage(e.target.value as AppLanguage)}>
                <option value="id">Indonesia</option>
                <option value="ar">Arab</option>
                <option value="en">English</option>
              </select>
            </div>
            <div className="field">
              <label>Target Model</label>
              <input value={targetModel} onChange={(e) => setTargetModel(e.target.value)} />
            </div>
          </div>

          <div className="field"><label>Role (Peran AI)</label><input value={role} onChange={(e) => setRole(e.target.value)} /></div>
          <div className="field"><label>Objective (Tujuan)</label><textarea value={objective} onChange={(e) => setObjective(e.target.value)} placeholder="Jelaskan hasil utama yang ingin dicapai..." /></div>
          <div className="field"><label>Context (Konteks)</label><textarea value={context} onChange={(e) => setContext(e.target.value)} placeholder="Audiens, latar belakang proyek, atau situasi penggunaan..." /></div>
          <div className="field"><label>Input / Bahan</label><textarea value={inputMaterials} onChange={(e) => setInputMaterials(e.target.value)} placeholder="Teks sumber, catatan, atau data yang akan diberikan..." /></div>
          <div className="field"><label>Instructions (Instruksi)</label><textarea value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Instruksi spesifik langkah demi langkah..." /></div>
          {(mode === 'advanced' || mode === 'expert') && (
            <div className="field"><label>Workflow (Tahapan Kerja)</label><textarea value={workflow} onChange={(e) => setWorkflow(e.target.value)} placeholder="1. Analisis bahan -> 2. Rancang kerangka -> 3. Validasi..." /></div>
          )}
          <div className="field"><label>Output Format</label><textarea value={outputFormat} onChange={(e) => setOutputFormat(e.target.value)} /></div>
          <div className="field"><label>Constraints (Batasan & Larangan)</label><textarea value={constraints} onChange={(e) => setConstraints(e.target.value)} /></div>
          <div className="field"><label>Quality Requirements</label><input value={qualityRequirements} onChange={(e) => setQualityRequirements(e.target.value)} /></div>
          <div className="field"><label>Validation Criteria</label><input value={validationCriteria} onChange={(e) => setValidationCriteria(e.target.value)} /></div>

          <div className="field">
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                type="checkbox"
                style={{ width: 'auto' }}
                checked={includeIslamicStandards}
                onChange={(e) => setIncludeIslamicStandards(e.target.checked)}
              />
              Aktifkan Standar Khusus Keilmuan Islam (anti-fabrikasi ibarat & dalil)
            </label>
          </div>
          {includeIslamicStandards && (
            <div className="field">
              <label>Bidang Keilmuan Islam</label>
              <select value={islamicDiscipline} onChange={(e) => setIslamicDiscipline(e.target.value)}>
                {ISLAMIC_DISCIPLINES.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          )}
        </div>

        <PromptOutputCard
          title={title}
          content={generated}
          moduleId="prompt-architect"
          category="Prompt Architect"
          mode={mode}
          language={language}
          onSave={onSave}
          onNotify={onNotify}
        />
      </div>
    </div>
  );
}
