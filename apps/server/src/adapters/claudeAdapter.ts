import { serverConfig } from '../config.js';
import { fetchWithTimeout, type AIProviderAdapter, type GenerateRequest, type GenerateResponse } from './baseAdapter.js';

const MODELS = ['claude-3-5-sonnet-latest', 'claude-3-5-haiku-latest'];

export class ClaudeAdapter implements AIProviderAdapter {
  id = 'claude' as const;

  getStatus() {
    const configured = Boolean(serverConfig.keys.claude);
    return {
      id: this.id,
      displayName: 'Anthropic Claude',
      configured,
      capabilities: ['text-generation', 'long-context-analysis', 'scientific-editing'],
      models: MODELS,
      message: configured
        ? 'ANTHROPIC_API_KEY terdeteksi di server.'
        : 'Belum terhubung. Tambahkan ANTHROPIC_API_KEY di apps/server/.env lalu restart server.'
    };
  }

  async generate(request: GenerateRequest): Promise<GenerateResponse> {
    if (!serverConfig.keys.claude) {
      throw new Error('Anthropic Claude belum terkonfigurasi. Isi ANTHROPIC_API_KEY pada apps/server/.env.');
    }
    const model = request.model || MODELS[0];
    const res = await fetchWithTimeout(
      'https://api.anthropic.com/v1/messages',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': serverConfig.keys.claude,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model,
          max_tokens: 2048,
          ...(request.systemInstruction ? { system: request.systemInstruction } : {}),
          messages: [{ role: 'user', content: request.prompt }]
        })
      },
      request.timeoutMs || serverConfig.requestTimeoutMs
    );

    if (!res.ok) {
      throw new Error(`Anthropic API gagal (${res.status}): ${await res.text()}`);
    }

    const data = await res.json() as any;
    const text = data?.content?.find((c: any) => c.type === 'text')?.text;
    if (!text) throw new Error('Respons Anthropic Claude tidak memuat teks output.');

    return {
      providerId: this.id,
      model,
      text,
      usage: {
        inputTokens: data?.usage?.input_tokens,
        outputTokens: data?.usage?.output_tokens
      }
    };
  }
}
