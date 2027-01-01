import { serverConfig } from '../config.js';
import { fetchWithTimeout, type AIProviderAdapter, type GenerateRequest, type GenerateResponse } from './baseAdapter.js';

const MODELS = ['gemini-2.0-flash', 'gemini-1.5-pro', 'gemini-1.5-flash'];

export class GeminiAdapter implements AIProviderAdapter {
  id = 'gemini' as const;

  getStatus() {
    const configured = Boolean(serverConfig.keys.gemini);
    return {
      id: this.id,
      displayName: 'Google Gemini',
      configured,
      capabilities: ['text-generation', 'prompt-refinement', 'multilingual-id-ar-en'],
      models: MODELS,
      message: configured
        ? 'GEMINI_API_KEY terdeteksi di server.'
        : 'Belum terhubung. Tambahkan GEMINI_API_KEY di apps/server/.env lalu restart server.'
    };
  }

  async generate(request: GenerateRequest): Promise<GenerateResponse> {
    if (!serverConfig.keys.gemini) {
      throw new Error('Google Gemini belum terkonfigurasi. Isi GEMINI_API_KEY pada apps/server/.env.');
    }
    const model = request.model || MODELS[0];
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(serverConfig.keys.gemini)}`;
    const body = {
      ...(request.systemInstruction ? { systemInstruction: { parts: [{ text: request.systemInstruction }] } } : {}),
      contents: [{ parts: [{ text: request.prompt }] }]
    };

    const res = await fetchWithTimeout(
      url,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      },
      request.timeoutMs || serverConfig.requestTimeoutMs
    );

    if (!res.ok) {
      throw new Error(`Gemini API gagal (${res.status}): ${await res.text()}`);
    }

    const data = await res.json() as any;
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Respons Gemini tidak memuat teks output.');

    return {
      providerId: this.id,
      model,
      text,
      usage: {
        inputTokens: data?.usageMetadata?.promptTokenCount,
        outputTokens: data?.usageMetadata?.candidatesTokenCount
      }
    };
  }
}
