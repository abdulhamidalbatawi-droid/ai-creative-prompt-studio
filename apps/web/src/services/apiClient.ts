import type { AIProviderId, AIProviderStatus } from '@acps/shared';

export interface AIStatusResponse {
  ok: boolean;
  providers: AIProviderStatus[];
  timestamp?: string;
}

export async function fetchAIProviderStatuses(backendUrl: string): Promise<AIStatusResponse | null> {
  try {
    const res = await fetch(`${backendUrl.replace(/\/$/, '')}/api/ai/status`, {
      method: 'GET'
    });
    if (!res.ok) return null;
    return (await res.json()) as AIStatusResponse;
  } catch {
    return null;
  }
}

export async function runAIGenerate(params: {
  backendUrl: string;
  providerId: AIProviderId;
  model?: string;
  prompt: string;
  systemInstruction?: string;
  timeoutMs?: number;
  userConsentConfirmed: boolean;
}): Promise<{ ok: boolean; text?: string; error?: string }> {
  try {
    const res = await fetch(`${params.backendUrl.replace(/\/$/, '')}/api/ai/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        providerId: params.providerId,
        model: params.model,
        prompt: params.prompt,
        systemInstruction: params.systemInstruction,
        timeoutMs: params.timeoutMs,
        userConsentConfirmed: params.userConsentConfirmed
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      return { ok: false, error: data?.error || `HTTP ${res.status}` };
    }
    return { ok: true, text: data.result?.text };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error
        ? `Backend tidak dapat dihubungi (${err.message}). Pastikan apps/server sedang berjalan.`
        : 'Backend tidak dapat dihubungi.'
    };
  }
}
