import type { AIProviderId, AIProviderStatus } from '@acps/shared';

export interface GenerateRequest {
  model?: string;
  prompt: string;
  systemInstruction?: string;
  timeoutMs?: number;
}

export interface GenerateResponse {
  providerId: AIProviderId;
  model: string;
  text: string;
  usage?: {
    inputTokens?: number;
    outputTokens?: number;
  };
}

export interface AIProviderAdapter {
  id: AIProviderId;
  getStatus(): AIProviderStatus;
  generate(request: GenerateRequest): Promise<GenerateResponse>;
}

export async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}
