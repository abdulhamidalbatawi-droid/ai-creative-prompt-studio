import type { AIProviderId } from '@acps/shared';
import type { AIProviderAdapter } from './baseAdapter.js';
import { GeminiAdapter } from './geminiAdapter.js';
import { OpenAIAdapter } from './openaiAdapter.js';
import { ClaudeAdapter } from './claudeAdapter.js';
import { ElevenLabsAdapter } from './elevenlabsAdapter.js';

const adapters: Record<AIProviderId, AIProviderAdapter> = {
  gemini: new GeminiAdapter(),
  openai: new OpenAIAdapter(),
  claude: new ClaudeAdapter(),
  elevenlabs: new ElevenLabsAdapter()
};

export function listProviderStatuses() {
  return Object.values(adapters).map((adapter) => adapter.getStatus());
}

export function getAdapter(providerId: AIProviderId): AIProviderAdapter {
  return adapters[providerId];
}
