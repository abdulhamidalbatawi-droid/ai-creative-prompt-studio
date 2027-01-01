import { useState, useMemo } from 'react';
import type { AppLanguage, ModuleId, PromptMode } from '@acps/shared';
import { PromptOutputCard } from '../components/PromptOutputCard';

interface Props {
  onSave: (title: string, content: string, moduleId: ModuleId, category: string, mode: PromptMode, language: AppLanguage) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function AudioStudioModule({ onSave, onNotify }: Props) {
  const [title, setTitle] = useState('Narasi Edukasi & Pelafalan Arab');
  const [audioType, setAudioType] = useState('Narasi edukasi');
  const [language, setLanguage] = useState<AppLanguage>('id');
  const [voiceChar, setVoiceChar] = useState('Hangat, jelas, artikulatif');
  const [speed, setSpeed] = useState('Sedang (0.95x untuk istilah Arab)');
  const [emotion, setEmotion] = useState('Tenang dan edukatif');
  const [pauseRule, setPauseRule] = useState('Jeda 0.8 detik antara teks Arab dan terjemahan');
  const [arabicMode, setArabicMode] = useState(true);
  const [scriptText, setScriptText] = useState('');

  const content = useMemo(
    () =>
      `# AUDIO & VOICE PROMPT
Jenis: ${audioType} | Bahasa Utama: ${language.toUpperCase()}
Karakter Suara: ${voiceChar}
Kecepatan: ${speed} | Emosi: ${emotion}
Pengaturan Jeda: ${pauseRule}

${arabicMode ? `# PENGATURAN KHUSUS BAHASA ARAB
- Perhatikan ketepatan makhraj huruf dan harakat.
- Pisahkan pembacaan teks Arab dan terjemahan.
- Beri penekanan ringan pada istilah teknis Arab.
- Catatan: jangan menjanjikan dukungan makhraj sempurna pada penyedia TTS yang tidak mendukung fitur tersebut.

` : ''}# NASKAH
${scriptText || '[Masukkan naskah narasi atau teks Arab berharakat di sini]'}`,
    [audioType, language, voiceChar, speed, emotion, pauseRule, arabicMode, scriptText]
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 07 — Audio & Voice Studio</h1>
          <p className="page-subtitle">Pengarah suara, narasi, podcast, dan kontrol pelafalan/jeda teks Arab & terjemahan.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Pengaturan Audio</h3>
          <div className="field"><label>Judul Naskah</label><input value={title} onChange={(e) => setTitle(e.target.value)} /></div>
          <div className="grid-2">
            <div className="field">
              <label>Jenis Audio</label>
              <select value={audioType} onChange={(e) => setAudioType(e.target.value)}>
                {['Narasi edukasi', 'Podcast', 'Dokumenter', 'Ceramah', 'Audiobook', 'Dialog', 'Voice over', 'Audio pembelajaran', 'Pengucapan bahasa Arab', 'Latihan pelafalan'].map((t) => <option key={t}>{t}</option>)}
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
          </div>
          <div className="grid-2">
            <div className="field"><label>Karakter Suara</label><input value={voiceChar} onChange={(e) => setVoiceChar(e.target.value)} /></div>
            <div className="field"><label>Kecepatan</label><input value={speed} onChange={(e) => setSpeed(e.target.value)} /></div>
          </div>
          <div className="grid-2">
            <div className="field"><label>Emosi / Intonasi</label><input value={emotion} onChange={(e) => setEmotion(e.target.value)} /></div>
            <div className="field"><label>Aturan Jeda</label><input value={pauseRule} onChange={(e) => setPauseRule(e.target.value)} /></div>
          </div>
          <div className="field">
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" style={{ width: 'auto' }} checked={arabicMode} onChange={(e) => setArabicMode(e.target.checked)} />
              Aktifkan instruksi khusus pelafalan Arab (makhraj & harakat)
            </label>
          </div>
          <div className="field"><label>Naskah Audio</label><textarea value={scriptText} onChange={(e) => setScriptText(e.target.value)} /></div>
        </div>

        <PromptOutputCard title={title} content={content} moduleId="audio-studio" category="Audio Studio" mode="advanced" language={language} onSave={onSave} onNotify={onNotify} />
      </div>
    </div>
  );
}
