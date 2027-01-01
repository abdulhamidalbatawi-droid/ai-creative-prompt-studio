import type { HeuristicEvaluation, StructuredPromptInput } from './types.js';
import { ISLAMIC_STANDARDS_BLOCK, SCIENTIFIC_STANDARDS_BLOCK } from './constants.js';

function scoreField(text: string, minLen = 15, strongLen = 60): number {
  const cleaned = text.trim();
  if (!cleaned) return 20;
  if (cleaned.length < minLen) return 45;
  if (cleaned.length < strongLen) return 72;
  return 92;
}

export function evaluatePromptHeuristically(content: string, input?: Partial<StructuredPromptInput>): HeuristicEvaluation {
  const lower = content.toLowerCase();
  const notes: string[] = [];

  const clarity = scoreField(input?.objective || (lower.includes('objective') || lower.includes('tujuan') ? content.slice(0, 120) : ''), 15, 50);
  const completeness = Math.min(100, [
    'role', 'objective', 'context', 'input', 'instructions', 'workflow', 'output format', 'constraints', 'quality', 'validation'
  ].reduce((acc, k) => acc + (lower.includes(k) || lower.includes('peran') || lower.includes('tujuan') ? 10 : 0), 0));
  const context = scoreField(input?.context || '', 20, 70);
  const specificity = scoreField(input?.instructions || content, 40, 140);
  const constraints = lower.includes('jangan') || lower.includes('batasan') || lower.includes('constraint') || lower.includes('do not') ? 90 : 40;
  const outputDefinition = lower.includes('format') || lower.includes('output') || lower.includes('struktur') ? 88 : 45;
  const sourceReliability = lower.includes('verifikasi') || lower.includes('jangan mengarang') || lower.includes('sumber primer') ? 94 : 50;

  if (constraints < 70) notes.push('Tambahkan batasan eksplisit atau larangan untuk mengurangi jawaban melenceng.');
  if (context < 70) notes.push('Perluas konteks agar AI memahami audiens dan latar belakang tugas.');
  if (sourceReliability < 70) notes.push('Sertakan aturan anti-fabrikasi sumber atau penanda [PERLU VERIFIKASI].');
  if (outputDefinition < 70) notes.push('Definisikan format output (tabel, poin, JSON, atau struktur bagian) secara tegas.');

  const average = Math.round((clarity + completeness + context + specificity + constraints + outputDefinition + sourceReliability) / 7);

  return {
    clarity,
    completeness,
    context,
    specificity,
    constraints,
    outputDefinition,
    sourceReliability,
    average,
    notes,
    disclaimer: 'Skor ini merupakan evaluasi heuristik berbasis kelengkapan struktur teks, bukan pengukuran ilmiah pasti.'
  };
}

export function buildStructuredPrompt(input: StructuredPromptInput): string {
  const mode = input.mode ?? 'basic';
  const langLabel = input.language === 'ar' ? 'Bahasa Arab' : input.language === 'en' ? 'English' : 'Bahasa Indonesia';

  const sections: string[] = [
    `# ROLE (PERAN AI)
${input.role.trim() || 'Asisten ahli yang teliti, sistematis, dan taat pada fakta.'}`,
    `# OBJECTIVE (TUJUAN)
${input.objective.trim() || '[Isi tujuan utama tugas]'}`,
    `# CONTEXT (KONTEKS)
Bahasa output: ${langLabel}${input.targetModel ? ` | Target model: ${input.targetModel}` : ''} | Mode: ${mode.toUpperCase()}
${input.context.trim() || '[Tambahkan konteks latar belakang & audiens]'}`,
    `# INPUT (BAHAN)
${input.inputMaterials.trim() || 'Gunakan hanya bahan yang diberikan pengguna.'}`,
    `# INSTRUCTIONS (INSTRUKSI)
${input.instructions.trim() || 'Kerjakan secara berurutan, jelas, dan tidak ambigu.'}`
  ];

  if (mode === 'advanced' || mode === 'expert' || input.workflow.trim()) {
    sections.push(`# WORKFLOW (TAHAPAN KERJA)
${input.workflow.trim() || '1. Pahami tujuan dan bahan.\n2. Susun kerangka utama.\n3. Kembangkan isi sesuai batasan.\n4. Lakukan pemeriksaan konsistensi.'}`);
  }

  sections.push(`# OUTPUT FORMAT
${input.outputFormat.trim() || 'Susun dalam bagian-bagian berlabel jelas dengan bahasa yang mudah dipindai.'}`);

  const constraintLines = [input.constraints.trim()].filter(Boolean);
  if (input.includeIslamicStandards) {
    constraintLines.push(ISLAMIC_STANDARDS_BLOCK + (input.islamicDiscipline ? `
Bidang keilmuan Islam: ${input.islamicDiscipline}` : ''));
  } else if (mode === 'expert') {
    constraintLines.push(SCIENTIFIC_STANDARDS_BLOCK);
  }
  sections.push(`# CONSTRAINTS (BATASAN)
${constraintLines.join('\n\n') || 'Hindari klaim tanpa dasar dan jangan menambahkan instruksi yang saling bertentangan.'}`);

  sections.push(`# QUALITY REQUIREMENTS (STANDAR KUALITAS)
${input.qualityRequirements.trim() || 'Jelas, akurat, sistematis, sesuai tingkat pembaca, dan siap digunakan ulang.'}`);
  sections.push(`# VALIDATION CRITERIA (KRITERIA VALIDASI)
${input.validationCriteria.trim() || 'Pastikan seluruh bagian output lengkap, tidak ada informasi yang dikarang, dan format sesuai permintaan.'}`);

  return sections.join('\n\n');
}
