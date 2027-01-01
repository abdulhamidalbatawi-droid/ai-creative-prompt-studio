import { serverConfig } from '../config.js';
import { fetchWithTimeout, type AIProviderAdapter, type GenerateRequest, type GenerateResponse } from './baseAdapter.js';

const MODELS = ['gpt-4o-mini', 'gpt-4o'];

export class OpenAIAdapter implements AIProviderAdapter {
  id = 'openai' as const;

  getStatus() {
    const configured = Boolean(serverConfig.keys.openai);
    return {
      id: this.id,
      displayName: 'OpenAI',
      configured,
      capabilities: ['text-generation', 'prompt-refinement', 'image-adapter-ready', 'audio-adapter-ready'],
      models: MODELS,
      message: configured
        ? 'OPENAI_API_KEY terdeteksi di server.'
        : 'Belum terhubung. Tambahkan OPENAI_API_KEY di apps/server/.env lalu restart server.'
    };
  }

  async generate(request: GenerateRequest): Promise<GenerateResponse> {
    if (!serverConfig.keys.openai) {
      throw new Error('OpenAI belum terkonfigurasi. Isi OPENAI_API_KEY pada apps/server/.env.');
    }
    const model = request.model || MODELS[0];
    const messages = [
      ...(request.systemInstruction ? [{ role: 'system', content: request.systemInstruction }] : []),
      { role: 'user', content: request.prompt }
    ];

    const res = await fetchWithTimeout(
      'https://api.openai.com/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${serverConfig.keys.openai}`
        },
        body: JSON.stringify({ model, messages })
      },
      request.timeoutMs || serverConfig.requestTimeoutMs
    );

    if (!res.ok) {
      throw new Error(`OpenAI API gagal (${res.status}): ${await res.text()}`);
    }

    const data = await res.json() as any;
    const text = data?.choices?.[0]?.message?.content;
    if (!text) throw new Error('Respons OpenAI tidak memuat teks output.');

    return {
      providerId: this.id,
      model,
      text,
      usage: {
        inputTokens: data?.usage?.prompt_tokens,
        outputTokens: data?.usage?.completion_tokens
      }
    };
  }
}
