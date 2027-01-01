import Dexie, { type Table } from 'dexie';
import {
  BUILTIN_DESIGN_STYLES,
  type AppSettings,
  type DesignStyleRecord,
  type ProjectRecord,
  type PromptRecord,
  type PromptVersionRecord,
  type ReferenceRecord,
  type UsageLogRecord
} from '@acps/shared';

export class StudioDatabase extends Dexie {
  prompts!: Table<PromptRecord, string>;
  promptVersions!: Table<PromptVersionRecord, string>;
  projects!: Table<ProjectRecord, string>;
  styles!: Table<DesignStyleRecord, string>;
  references!: Table<ReferenceRecord, string>;
  usageLogs!: Table<UsageLogRecord, string>;
  settings!: Table<AppSettings, string>;

  constructor() {
    super('ai_creative_prompt_studio_db');
    this.version(1).stores({
      prompts: 'id, moduleId, projectId, category, isFavorite, updatedAt',
      promptVersions: 'id, promptId, versionNumber, createdAt',
      projects: 'id, status, updatedAt',
      styles: 'id, isCustom, name',
      references: 'id, projectId, verificationStatus',
      usageLogs: 'id, providerId, status, createdAt',
      settings: 'id'
    });
  }
}

export const db = new StudioDatabase();

export const DEFAULT_SETTINGS: AppSettings = {
  id: 'default',
  theme: 'dark',
  language: 'id',
  defaultArabicFont: 'Amiri',
  defaultLatinFont: 'Poppins',
  defaultFontSize: 15,
  defaultProvider: 'gemini',
  defaultModel: 'gemini-2.0-flash',
  backendUrl: 'http://localhost:4000',
  requestTimeoutMs: 25000,
  privacyConsentExternalAI: false,
  updatedAt: new Date().toISOString()
};

export async function seedInitialData(): Promise<void> {
  const existingSettings = await db.settings.get('default');
  if (!existingSettings) {
    await db.settings.put(DEFAULT_SETTINGS);
  }

  const styleCount = await db.styles.count();
  if (styleCount === 0) {
    await db.styles.bulkPut(BUILTIN_DESIGN_STYLES);
  }

  const projectCount = await db.projects.count();
  if (projectCount === 0) {
    const now = new Date().toISOString();
    await db.projects.put({
      id: 'proj-zakat-emas-sample',
      title: 'Video Pembelajaran Zakat Emas Berdasarkan Fathul Qarib',
      domain: 'Fikih & Video Edukasi',
      summary: 'Contoh alur proyek terpadu mulai dari riset teks sumber hingga pemeriksaan hasil akhir.',
      status: 'active',
      stages: [
        { id: 's1', title: 'Riset materi', status: 'in_progress', notes: 'Masukkan ibarat sumber asli sebelum menulis naskah.' },
        { id: 's2', title: 'Penyusunan kerangka', status: 'todo', notes: '' },
        { id: 's3', title: 'Penulisan naskah', status: 'todo', notes: '' },
        { id: 's4', title: 'Pembuatan storyboard', status: 'todo', notes: '' },
        { id: 's5', title: 'Pembuatan prompt gambar', status: 'todo', notes: '' },
        { id: 's6', title: 'Pembuatan prompt video', status: 'todo', notes: '' },
        { id: 's7', title: 'Pembuatan naskah audio', status: 'todo', notes: '' },
        { id: 's8', title: 'Penyuntingan', status: 'todo', notes: '' },
        { id: 's9', title: 'Pemeriksaan hasil', status: 'todo', notes: '' }
      ],
      assets: [],
      createdAt: now,
      updatedAt: now
    });
  }
}

export async function exportFullBackupJson(): Promise<string> {
  const payload = {
    app: 'AI Creative Prompt Studio',
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    data: {
      prompts: await db.prompts.toArray(),
      promptVersions: await db.promptVersions.toArray(),
      projects: await db.projects.toArray(),
      styles: await db.styles.toArray(),
      references: await db.references.toArray(),
      settings: await db.settings.toArray()
    }
  };
  return JSON.stringify(payload, null, 2);
}

export async function restoreFullBackupJson(rawJson: string): Promise<number> {
  const parsed = JSON.parse(rawJson);
  if (!parsed?.data) throw new Error('Format JSON backup tidak valid.');
  const d = parsed.data;
  await db.transaction('rw', [db.prompts, db.promptVersions, db.projects, db.styles, db.references, db.settings], async () => {
    if (Array.isArray(d.prompts)) await db.prompts.bulkPut(d.prompts);
    if (Array.isArray(d.promptVersions)) await db.promptVersions.bulkPut(d.promptVersions);
    if (Array.isArray(d.projects)) await db.projects.bulkPut(d.projects);
    if (Array.isArray(d.styles)) await db.styles.bulkPut(d.styles);
    if (Array.isArray(d.references)) await db.references.bulkPut(d.references);
    if (Array.isArray(d.settings)) await db.settings.bulkPut(d.settings);
  });
  return Array.isArray(d.prompts) ? d.prompts.length : 0;
}
