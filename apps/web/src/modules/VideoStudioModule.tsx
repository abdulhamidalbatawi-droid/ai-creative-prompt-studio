import { useState, useMemo } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { AppLanguage, ModuleId, PromptMode } from '@acps/shared';
import { PromptOutputCard } from '../components/PromptOutputCard';

interface Scene {
  id: number;
  duration: string;
  visual: string;
  camera: string;
  lighting: string;
  narration: string;
  audio: string;
}

interface Props {
  onSave: (title: string, content: string, moduleId: ModuleId, category: string, mode: PromptMode, language: AppLanguage) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function VideoStudioModule({ onSave, onNotify }: Props) {
  const [title, setTitle] = useState('Video Pembelajaran Zakat Emas');
  const [videoType, setVideoType] = useState('Video pembelajaran kitab');
  const [duration, setDuration] = useState('3 Menit');
  const [ratio, setRatio] = useState('16:9');
  const [style, setStyle] = useState('Pesantren Modern + Cinematic Soft');
  const [narrator, setNarrator] = useState('Tenang, jelas, berwibawa');
  const [scenes, setScenes] = useState<Scene[]>([
    {
      id: 1,
      duration: '0:00 - 0:20',
      visual: 'Opening judul dengan latar hijau zamrud gelap dan aksen emas halus.',
      camera: 'Slow zoom in',
      lighting: 'Soft directional warm light',
      narration: 'Pembukaan singkat mengenalkan topik dan tujuan pembelajaran.',
      audio: 'Musik instrumen lembut tanpa mengganggu vokal'
    }
  ]);

  const addScene = () => {
    setScenes((prev) => [
      ...prev,
      { id: prev.length + 1, duration: '0:20 - 0:45', visual: '', camera: 'Static / medium shot', lighting: 'Natural soft light', narration: '', audio: '' }
    ]);
  };

  const updateScene = (id: number, key: keyof Scene, value: string) => {
    setScenes((prev) => prev.map((s) => (s.id === id ? { ...s, [key]: value } : s)));
  };

  const output = useMemo(() => {
    const storyboardText = scenes
      .map(
        (s) =>
          `## Adegan ${s.id} (${s.duration})
- Visual & Posisi Subjek: ${s.visual || '[Isi visual]'}
- Kamera: ${s.camera}
- Pencahayaan: ${s.lighting}
- Narasi/Dialog: ${s.narration || '[Isi narasi]'}
- Musik/SFX: ${s.audio || '-'}
- Prompt Gambar/Video: ${style}, ${s.visual || '[deskripsikan adegan]'}, ${s.camera}, ${s.lighting}, rasio ${ratio}`
      )
      .join('\n\n');

    return `# MASTER VIDEO PROMPT
Judul: ${title}
Jenis: ${videoType} | Durasi: ${duration} | Rasio: ${ratio}
Gaya Visual: ${style} | Karakter Narator: ${narrator}

# STORYBOARD & PROMPT PER ADEGAN
${storyboardText}

# ARAHAN PENYUNTINGAN
- Jaga konsistensi palet warna dan tipografi antar adegan.
- Pastikan teks Arab (jika ada) berharakat jelas dan RTL benar.
- Jangan mempercepat narasi saat menjelaskan kaidah penting.`;
  }, [title, videoType, duration, ratio, style, narrator, scenes]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 04 — Video Production Studio</h1>
          <p className="page-subtitle">Master video prompt, Storyboard Generator per adegan, naskah narasi, dan arahan penyuntingan.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Pengaturan Video</h3>
          <div className="field"><label>Judul Video</label><input value={title} onChange={(e) => setTitle(e.target.value)} /></div>
          <div className="grid-2">
            <div className="field">
              <label>Jenis Video</label>
              <select value={videoType} onChange={(e) => setVideoType(e.target.value)}>
                {['Video edukasi', 'Video ilmiah', 'Dokumenter', 'Video sejarah', 'Video penjelasan konsep', 'Video pembelajaran kitab', 'Video animasi', 'Video presentasi', 'Video storytelling', 'Video promosi edukatif'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="field"><label>Rasio Layar</label><select value={ratio} onChange={(e) => setRatio(e.target.value)}><option>16:9</option><option>9:16</option><option>1:1</option></select></div>
          </div>
          <div className="grid-2">
            <div className="field"><label>Durasi</label><input value={duration} onChange={(e) => setDuration(e.target.value)} /></div>
            <div className="field"><label>Gaya Visual</label><input value={style} onChange={(e) => setStyle(e.target.value)} /></div>
          </div>
          <div className="field"><label>Karakter Narator</label><input value={narrator} onChange={(e) => setNarrator(e.target.value)} /></div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '14px 0 8px' }}>
            <h3 style={{ margin: 0 }}>Storyboard ({scenes.length} Adegan)</h3>
            <button type="button" className="btn btn-gold" onClick={addScene}><Plus size={14} /> Tambah Adegan</button>
          </div>

          {scenes.map((scene) => (
            <div key={scene.id} style={{ padding: 10, borderRadius: 8, background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <strong>Adegan {scene.id}</strong>
                {scenes.length > 1 && (
                  <button type="button" className="btn btn-danger" style={{ padding: '3px 7px' }} onClick={() => setScenes((p) => p.filter((x) => x.id !== scene.id))}>
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
              <div className="grid-2">
                <div className="field"><label>Durasi</label><input value={scene.duration} onChange={(e) => updateScene(scene.id, 'duration', e.target.value)} /></div>
                <div className="field"><label>Gerakan Kamera</label><input value={scene.camera} onChange={(e) => updateScene(scene.id, 'camera', e.target.value)} /></div>
              </div>
              <div className="field"><label>Deskripsi Visual</label><textarea value={scene.visual} onChange={(e) => updateScene(scene.id, 'visual', e.target.value)} /></div>
              <div className="field"><label>Narasi / Dialog</label><textarea value={scene.narration} onChange={(e) => updateScene(scene.id, 'narration', e.target.value)} /></div>
            </div>
          ))}
        </div>

        <PromptOutputCard
          title={title}
          content={output}
          moduleId="video-studio"
          category="Video Studio"
          mode="advanced"
          onSave={onSave}
          onNotify={onNotify}
        />
      </div>
    </div>
  );
}
