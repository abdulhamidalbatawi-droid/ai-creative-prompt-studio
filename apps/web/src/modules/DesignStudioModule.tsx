import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { DesignStyleRecord } from '@acps/shared';

interface Props {
  styles: DesignStyleRecord[];
  onAddStyle: (style: DesignStyleRecord) => Promise<void>;
  onDeleteStyle: (id: string) => Promise<void>;
}

export function DesignStudioModule({ styles, onAddStyle, onDeleteStyle }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [paletteText, setPaletteText] = useState('#0F3D2E, #D5B977, #F8F5EE');
  const [typography, setTypography] = useState('Amiri + Poppins');
  const [recommendedUse, setRecommendedUse] = useState('Infografis & Modul Pembelajaran');

  const handleCreate = async () => {
    if (!name.trim()) return;
    await onAddStyle({
      id: `custom-${Date.now()}`,
      name: name.trim(),
      description: description.trim() || 'Style kustom buatan pengguna.',
      palette: paletteText.split(',').map((s) => s.trim()).filter(Boolean),
      typography,
      composition: 'Seimbang, fokus konten utama.',
      ornament: 'Sesuai kebutuhan proyek.',
      visualCharacter: 'Kustom',
      recommendedUse,
      isCustom: true
    });
    setName('');
    setDescription('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 09 — Design Style Studio</h1>
          <p className="page-subtitle">Perpustakaan 15 style desain bawaan + pembuatan style kustom tersimpan di IndexedDB.</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3>Buat Style Kustom</h3>
        <div className="grid-3">
          <div className="field"><label>Nama Style</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Contoh: Kajian Arudh Elegan" /></div>
          <div className="field"><label>Palet Warna (hex, pisah koma)</label><input value={paletteText} onChange={(e) => setPaletteText(e.target.value)} /></div>
          <div className="field"><label>Tipografi</label><input value={typography} onChange={(e) => setTypography(e.target.value)} /></div>
        </div>
        <div className="grid-2">
          <div className="field"><label>Deskripsi</label><input value={description} onChange={(e) => setDescription(e.target.value)} /></div>
          <div className="field"><label>Penggunaan Disarankan</label><input value={recommendedUse} onChange={(e) => setRecommendedUse(e.target.value)} /></div>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleCreate}><Plus size={14} /> Simpan Style</button>
      </div>

      <div className="grid-3">
        {styles.map((style) => (
          <div key={style.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>{style.name}</h3>
              {style.isCustom && (
                <button type="button" className="btn btn-danger" style={{ padding: '4px 7px' }} onClick={() => onDeleteStyle(style.id)}>
                  <Trash2 size={12} />
                </button>
              )}
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '6px 0' }}>{style.description}</p>
            <div className="swatch-row">
              {style.palette.map((hex, i) => (
                <span key={i} className="swatch" style={{ background: hex }} title={hex} />
              ))}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
              <div><strong>Tipografi:</strong> {style.typography}</div>
              <div><strong>Cocok untuk:</strong> {style.recommendedUse}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
