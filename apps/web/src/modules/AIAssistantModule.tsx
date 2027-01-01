import { useState } from 'react';
import type { AIProviderId, AIProviderStatus, AppSettings } from '@acps/shared';
import { runAIGenerate } from '../services/apiClient';
import { Send, AlertCircle } from 'lucide-react';

interface Props {
  settings: AppSettings;
  providers: AIProviderStatus[];
  onNotify: (msg: string) => void;
}

export function AIAssistantModule({ settings, providers, onNotify }: Props) {
  const [providerId, setProviderId] = useState<AIProviderId>(settings.defaultProvider);
  const [idea, setIdea] = useState('');
  const [consent, setConsent] = useState(settings.privacyConsentExternalAI);
  const [loading, setLoading] = useState(false);
  const [responseText, setResponseText] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  const selected = providers.find((p) => p.id === providerId);

  const handleSend = async () => {
    if (!idea.trim()) return;
    if (!consent) {
      setErrorText('Harap centang persetujuan sebelum mengirim data ke penyedia AI eksternal.');
      return;
    }
    setLoading(true);
    setErrorText(null);
    setResponseText(null);
    const res = await runAIGenerate({
      backendUrl: settings.backendUrl,
      providerId,
      model: selected?.models?.[0],
      prompt: `Bantu saya menyempurnakan gagasan berikut menjadi prompt AI terstruktur. Jika ada informasi penting yang belum tersedia, ajukan pertanyaan klarifikasi singkat terlebih dahulu.

Gagasan pengguna:
${idea}`,
      systemInstruction: 'Anda adalah asisten prompt engineering yang jujur, sistematis, dan tidak mengarang referensi.',
      timeoutMs: settings.requestTimeoutMs,
      userConsentConfirmed: true
    });
    setLoading(false);
    if (!res.ok) {
      setErrorText(res.error || 'Gagal menghubungi penyedia AI.');
      onNotify('Koneksi AI belum aktif.');
      return;
    }
    setResponseText(res.text || '');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modul 11 — AI Assistant</h1>
          <p className="page-subtitle">Konsultasi interaktif melalui backend adapter. Tidak ada respons simulasi palsu apabila API belum aktif.</p>
        </div>
      </div>

      <div className="card">
        <div className="grid-2">
          <div className="field">
            <label>Penyedia AI</label>
            <select value={providerId} onChange={(e) => setProviderId(e.target.value as AIProviderId)}>
              {providers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.displayName} ({p.configured ? 'Terhubung' : 'Belum Terhubung'})
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Status Koneksi</label>
            <div style={{ paddingTop: 8 }}>
              <span className={`badge ${selected?.configured ? 'ok' : 'warn'}`}>
                {selected?.configured ? 'Siap digunakan via backend' : 'Belum terhubung — isi API Key di apps/server/.env'}
              </span>
            </div>
          </div>
        </div>

        <div className="field">
          <label>Jelaskan gagasan Anda</label>
          <textarea value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="Contoh: Saya ingin membuat seri video singkat tentang kaidah Nahwu untuk pemula..." />
        </div>

        <div className="field">
          <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" style={{ width: 'auto' }} checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            Saya menyetujui teks di atas dikirim ke {selected?.displayName || providerId} melalui backend lokal saya.
          </label>
        </div>

        <button type="button" className="btn btn-primary" disabled={loading} onClick={handleSend}>
          <Send size={14} />
          {loading ? 'Menghubungi Backend...' : 'Kirim ke AI Assistant'}
        </button>

        {errorText && (
          <div style={{ marginTop: 14, padding: 12, borderRadius: 8, border: '1px solid var(--status-warn)', background: 'var(--bg-input)', display: 'flex', gap: 8 }}>
            <AlertCircle size={16} style={{ color: 'var(--status-warn)', flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 12.5 }}>{errorText}</div>
          </div>
        )}

        {responseText && (
          <div style={{ marginTop: 14 }}>
            <h3>Respons AI</h3>
            <div className="prompt-preview">{responseText}</div>
          </div>
        )}
      </div>
    </div>
  );
}
