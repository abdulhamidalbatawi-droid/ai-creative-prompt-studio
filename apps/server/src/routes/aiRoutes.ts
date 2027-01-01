import { Router } from 'express';
import { z } from 'zod';
import { getAdapter, listProviderStatuses } from '../adapters/registry.js';

export const aiRoutes = Router();

const generateSchema = z.object({
  providerId: z.enum(['gemini', 'openai', 'claude', 'elevenlabs']),
  model: z.string().min(1).max(120).optional(),
  prompt: z.string().min(5).max(30000),
  systemInstruction: z.string().max(10000).optional(),
  timeoutMs: z.number().int().min(2000).max(60000).optional(),
  userConsentConfirmed: z.boolean().refine((v) => v === true, {
    message: 'Persetujuan pengiriman data ke layanan AI eksternal wajib dikonfirmasi.'
  })
});

aiRoutes.get('/status', (_req, res) => {
  res.json({
    ok: true,
    providers: listProviderStatuses(),
    timestamp: new Date().toISOString()
  });
});

aiRoutes.post('/generate', async (req, res) => {
  const parsed = generateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: 'Permintaan tidak valid.',
      details: parsed.error.flatten()
    });
    return;
  }

  try {
    const adapter = getAdapter(parsed.data.providerId);
    const result = await adapter.generate({
      model: parsed.data.model,
      prompt: parsed.data.prompt,
      systemInstruction: parsed.data.systemInstruction,
      timeoutMs: parsed.data.timeoutMs
    });
    res.json({ ok: true, result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Terjadi kesalahan saat menghubungi penyedia AI.';
    res.status(502).json({ ok: false, error: message });
  }
});
