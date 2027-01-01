import { useState } from 'react';
import { ARABIC_FONTS, LATIN_FONTS, BILINGUAL_TEMPLATES } from '@acps/shared';

export function TypographyStudioModule() {
  const [arabicFont, setArabicFont] = useState<string>(ARABIC_FONTS[1]);
  const [latinFont, setLatinFont] = useState<string>(LATIN_FONTS[1]);
  const [fontSize, setFontSize] = useState(24);
  const [lineHeight, setLineHeight] = useState(2.0);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [template, setTemplate] = useState<string>(BILINGUAL_TEMPLATES[0].id);
  const [arabicSample, setArabicSample] = useState('الْعِلْمُ نُورٌ يَهْدِي الْقُلُوبَ إِلَى الْحَقِّ وَالْخَيْرِ.');
  const [latinSample, setLatinSample] = useState('Ilmu adalah cahaya yang membimbing hati menuju kebenaran dan kebaikan.');

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 08 — Typography Studio</h1>
          <p className="page-subtitle">Uji kombinasi font Arab berharakat & Latin, arah RTL/LTR, serta 5 template bilingual.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Pengaturan Tipografi</h3>
          <div className="grid-2">
            <div className="field">
              <label>Font Arab</label>
              <select value={arabicFont} onChange={(e) => setArabicFont(e.target.value)}>
                {ARABIC_FONTS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Font Latin</label>
              <select value={latinFont} onChange={(e) => setLatinFont(e.target.value)}>
                {LATIN_FONTS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div className="grid-3">
            <div className="field"><label>Ukuran Arab ({fontSize}px)</label><input type="range" min={16} max={42} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} /></div>
            <div className="field"><label>Line Height ({lineHeight})</label><input type="range" min={1.2} max={2.8} step={0.1} value={lineHeight} onChange={(e) => setLineHeight(Number(e.target.value))} /></div>
            <div className="field"><label>Letter Spacing ({letterSpacing}px)</label><input type="range" min={-1} max={4} step={0.5} value={letterSpacing} onChange={(e) => setLetterSpacing(Number(e.target.value))} /></div>
          </div>
          <div className="field">
            <label>Template Bilingual</label>
            <select value={template} onChange={(e) => setTemplate(e.target.value)}>
              {BILINGUAL_TEMPLATES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </div>
          <div className="field"><label>Teks Arab Berharakat</label><textarea dir="rtl" value={arabicSample} onChange={(e) => setArabicSample(e.target.value)} /></div>
          <div className="field"><label>Terjemahan Indonesia</label><textarea value={latinSample} onChange={(e) => setLatinSample(e.target.value)} /></div>
        </div>

        <div className="card">
          <h3>Pratinjau Langsung</h3>
          <div style={{ padding: 18, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border-subtle)' }}>
            {template === 'side-by-side' ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, alignItems: 'center' }}>
                <div style={{ fontFamily: `'${latinFont}', sans-serif`, letterSpacing: `${letterSpacing}px`, lineHeight: 1.6 }}>{latinSample}</div>
                <div dir="rtl" style={{ fontFamily: `'${arabicFont}', serif`, fontSize, lineHeight, textAlign: 'right' }}>{arabicSample}</div>
              </div>
            ) : template === 'word' ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
                {arabicSample.split(' ').map((word, idx) => (
                  <div key={idx} style={{ padding: '6px 10px', borderRadius: 8, background: 'var(--bg-surface-elevated)', textAlign: 'center' }}>
                    <div dir="rtl" style={{ fontFamily: `'${arabicFont}', serif`, fontSize: Math.max(18, fontSize - 4) }}>{word}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: `'${latinFont}', sans-serif` }}>{latinSample.split(' ')[idx] || '—'}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div dir="rtl" style={{ fontFamily: `'${arabicFont}', serif`, fontSize, lineHeight, textAlign: 'right', marginBottom: 12 }}>{arabicSample}</div>
                <div style={{ fontFamily: `'${latinFont}', sans-serif`, letterSpacing: `${letterSpacing}px`, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{latinSample}</div>
              </div>
            )}
          </div>
          <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 10 }}>
            Catatan: Beberapa font lokal seperti Traditional Arabic atau KFGQPC Uthmanic Script tampil optimal apabila terpasang di perangkat pengguna.
          </p>
        </div>
      </div>
    </div>
  );
}
