import { serverConfig } from '../config.js';
import type { AIProviderAdapter, GenerateRequest, GenerateResponse } from './baseAdapter.js';

const MODELS = ['eleven_multilingual_v2', 'eleven_flash_v2_5'];

export class ElevenLabsAdapter implements AIProviderAdapter {
  id = 'elevenlabs' as const;

  getStatus() {
    const configured = Boolean(serverConfig.keys.elevenlabs);
    return {
      id: this.id,
      displayName: 'ElevenLabs',
      configured,
      capabilities: ['text-to-speech', 'voice-over-ready'],
      models: MODELS,
      message: configured
        ? 'ELEVENLABS_API_KEY terdeteksi. Gunakan endpoint audio khusus untuk sintesis suara (dukungan makhraj Arab klasik terbatas pada model multibahasa).'
        : 'Belum terhubung. Tambahkan ELEVENLABS_API_KEY di apps/server/.env lalu restart server.'
    };
  }

  async generate(_request: GenerateRequest): Promise<GenerateResponse> {
    throw new Error(
      'ElevenLabs adalah adapter audio/TTS. Untuk sintesis suara, gunakan endpoint audio khusus dengan pilihan voice_id yang terverifikasi; tidak ada teks palsu yang dihasilkan.'
    );
  }
}
