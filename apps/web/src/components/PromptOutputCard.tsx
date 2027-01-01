import { evaluatePromptHeuristically, type ModuleId, type PromptMode, type AppLanguage } from '@acps/shared';
import { Copy, Save, Download } from 'lucide-react';
import { copyTextSafe, downloadFile } from '../services/exportService';

interface PromptOutputCardProps {
  title: string;
  content: string;
  moduleId: ModuleId;
  category: string;
  mode?: PromptMode;
  language?: AppLanguage;
  onSave: (title: string, content: string, moduleId: ModuleId, category: string, mode: PromptMode, language: AppLanguage) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function PromptOutputCard({
  title,
  content,
  moduleId,
  category,
  mode = 'basic',
  language = 'id',
  onSave,
  onNotify
}: PromptOutputCardProps) {
  const score = evaluatePromptHeuristically(content);

  const handleCopy = async () => {
    const ok = await copyTextSafe(content);
    onNotify(ok ? 'Prompt disalin ke clipboard.' : 'Gagal menyalin. Salin secara manual dari kotak pratinjau.');
  };

  const handleExportMd = () => {
    const safeName = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40) || 'prompt';
    downloadFile(`${safeName}.md`, content, 'text/markdown;charset=utf-8');
    onNotify('Mengunduh file Markdown (.md). Pada Android WebView, gunakan tombol Salin bila unduhan diblokir.');
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
        <h3 style={{ margin: 0 }}>Hasil Prompt Terstruktur</h3>
        <span className="badge gold">Evaluasi Heuristik: {score.average}/100</span>
      </div>

      <div className="prompt-preview">{content}</div>

      <div className="btn-row" style={{ marginTop: 12 }}>
        <button type="button" className="btn btn-primary" onClick={() => onSave(title, content, moduleId, category, mode, language)}>
          <Save size={14} />
          Simpan ke Library
        </button>
        <button type="button" className="btn" onClick={handleCopy}>
          <Copy size={14} />
          Salin Prompt
        </button>
        <button type="button" className="btn" onClick={handleExportMd}>
          <Download size={14} />
          Ekspor .MD
        </button>
      </div>

      <div className="score-grid">
        <div className="score-item">Clarity<strong>{score.clarity}</strong></div>
        <div className="score-item">Completeness<strong>{score.completeness}</strong></div>
        <div className="score-item">Context<strong>{score.context}</strong></div>
        <div className="score-item">Specificity<strong>{score.specificity}</strong></div>
        <div className="score-item">Constraints<strong>{score.constraints}</strong></div>
        <div className="score-item">Output Def.<strong>{score.outputDefinition}</strong></div>
        <div className="score-item">Source Rel.<strong>{score.sourceReliability}</strong></div>
      </div>

      <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 10, marginBottom: 0 }}>
        {score.disclaimer}
      </p>
      {score.notes.length > 0 && (
        <ul style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 8, paddingLeft: 18 }}>
          {score.notes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
