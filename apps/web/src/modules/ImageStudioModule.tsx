import { useState, useMemo } from 'react';
import { IMAGE_STYLES, type AppLanguage, type ModuleId, type PromptMode } from '@acps/shared';
import { PromptOutputCard } from '../components/PromptOutputCard';

interface Props {
  onSave: (title: string, content: string, moduleId: ModuleId, category: string, mode: PromptMode, language: AppLanguage) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function ImageStudioModule({ onSave, onNotify }: Props) {
  const [imageType, setImageType] = useState('Ilustrasi ilmiah');
  const [subject, setSubject] = useState('');
  const [composition, setComposition] = useState('Seimbang, titik fokus di tengah');
  const [background, setBackground] = useState('Bersih, tidak ramai');
  const [lighting, setLighting] = useState('Soft studio lighting');
  const [angle, setAngle] = useState('Eye-level');
  const [palette, setPalette] = useState('Deep Emerald, Warm Ivory, Champagne Gold');
  const [style, setStyle] = useState<string>(IMAGE_STYLES[0]);
  const [ratio, setRatio] = useState('4:5');
  const [typography, setTypography] = useState('Minimal, sans-serif rapi');
  const [negative, setNegative] = useState('teks acak, blur, watermark, distorsi, warna berlebihan');

  const content = useMemo(
    () =>
      `# IMAGE GENERATION PROMPT
Jenis: ${imageType}
Gaya Seni: ${style}
Subjek Utama: ${subject || '[Deskripsikan subjek]'}
Komposisi: ${composition}
Latar Belakang: ${background}
Pencahayaan: ${lighting}
Sudut Kamera: ${angle}
Palet Warna: ${palette}
Tipografi (jika ada): ${typography}
Rasio Aspek: ${ratio}

# NEGATIVE PROMPT
${negative}

# VALIDASI
Pastikan tidak ada teks rusak, ornamen berlebihan, atau elemen yang menyalahi konteks ilmiah/edukatif.`,
    [imageType, style, subject, composition, background, lighting, angle, palette, typography, ratio, negative]
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 05 — Image Generation Studio</h1>
          <p className="page-subtitle">Susun prompt gambar presisi dengan 13 gaya visual dan negative prompt terpisah.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Parameter Gambar</h3>
          <div className="grid-2">
            <div className="field">
              <label>Jenis Gambar</label>
              <select value={imageType} onChange={(e) => setImageType(e.target.value)}>
                {['Ilustrasi ilmiah', 'Ilustrasi pendidikan', 'Poster', 'Sampul buku', 'Ilustrasi sejarah', 'Ilustrasi konsep', 'Karakter', 'Fotografi', 'Arsitektur', 'Desain produk', 'Visual Islami', 'Ilustrasi 3D'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Gaya Seni</label>
              <select value={style} onChange={(e) => setStyle(e.target.value)}>
                {IMAGE_STYLES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="field"><label>Subjek Utama</label><textarea value={subject} onChange={(e) => setSubject(e.target.value)} /></div>
          <div className="grid-2">
            <div className="field"><label>Komposisi</label><input value={composition} onChange={(e) => setComposition(e.target.value)} /></div>
            <div className="field"><label>Latar Belakang</label><input value={background} onChange={(e) => setBackground(e.target.value)} /></div>
          </div>
          <div className="grid-2">
            <div className="field"><label>Pencahayaan</label><input value={lighting} onChange={(e) => setLighting(e.target.value)} /></div>
            <div className="field"><label>Sudut Kamera</label><input value={angle} onChange={(e) => setAngle(e.target.value)} /></div>
          </div>
          <div className="grid-2">
            <div className="field"><label>Palet Warna</label><input value={palette} onChange={(e) => setPalette(e.target.value)} /></div>
            <div className="field"><label>Rasio Aspek</label><select value={ratio} onChange={(e) => setRatio(e.target.value)}><option>1:1</option><option>4:5</option><option>16:9</option><option>9:16</option><option>3:2</option></select></div>
          </div>
          <div className="field"><label>Tipografi</label><input value={typography} onChange={(e) => setTypography(e.target.value)} /></div>
          <div className="field"><label>Negative Prompt</label><textarea value={negative} onChange={(e) => setNegative(e.target.value)} /></div>
        </div>

        <PromptOutputCard
          title={`${imageType} - ${style}`}
          content={content}
          moduleId="image-studio"
          category="Image Studio"
          mode="advanced"
          onSave={onSave}
          onNotify={onNotify}
        />
      </div>
    </div>
  );
}
