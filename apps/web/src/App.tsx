import { useEffect, useState, useCallback } from 'react';
import {
  evaluatePromptHeuristically,
  type AIProviderStatus,
  type AppLanguage,
  type AppSettings,
  type DesignStyleRecord,
  type ModuleId,
  type ProjectRecord,
  type ProjectStage,
  type PromptMode,
  type PromptRecord
} from '@acps/shared';
import { db, DEFAULT_SETTINGS, seedInitialData } from './db/localDb';
import { fetchAIProviderStatuses } from './services/apiClient';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { TopBar } from './components/TopBar';
import { Toast } from './components/Toast';
import { DashboardModule } from './modules/DashboardModule';
import { PromptArchitectModule } from './modules/PromptArchitectModule';
import { ScientificStudioModule } from './modules/ScientificStudioModule';
import { EducationStudioModule } from './modules/EducationStudioModule';
import { VideoStudioModule } from './modules/VideoStudioModule';
import { ImageStudioModule } from './modules/ImageStudioModule';
import { InfographicStudioModule } from './modules/InfographicStudioModule';
import { AudioStudioModule } from './modules/AudioStudioModule';
import { TypographyStudioModule } from './modules/TypographyStudioModule';
import { DesignStudioModule } from './modules/DesignStudioModule';
import { PresentationStudioModule } from './modules/PresentationStudioModule';
import { AIAssistantModule } from './modules/AIAssistantModule';
import { PromptLibraryModule } from './modules/PromptLibraryModule';
import { ProjectManagerModule } from './modules/ProjectManagerModule';
import { SettingsModule } from './modules/SettingsModule';

const FALLBACK_PROVIDERS: AIProviderStatus[] = [
  { id: 'gemini', displayName: 'Google Gemini', configured: false, capabilities: [], models: ['gemini-2.0-flash'], message: 'Server lokal belum berjalan.' },
  { id: 'openai', displayName: 'OpenAI', configured: false, capabilities: [], models: ['gpt-4o-mini'], message: 'Server lokal belum berjalan.' },
  { id: 'claude', displayName: 'Anthropic Claude', configured: false, capabilities: [], models: ['claude-3-5-sonnet-latest'], message: 'Server lokal belum berjalan.' },
  { id: 'elevenlabs', displayName: 'ElevenLabs', configured: false, capabilities: [], models: ['eleven_multilingual_v2'], message: 'Server lokal belum berjalan.' }
];

export function App() {
  const [active, setActive] = useState<ModuleId>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [prompts, setPrompts] = useState<PromptRecord[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [styles, setStyles] = useState<DesignStyleRecord[]>([]);
  const [providers, setProviders] = useState<AIProviderStatus[]>(FALLBACK_PROVIDERS);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }, []);

  const loadAll = useCallback(async () => {
    await seedInitialData();
    const s = (await db.settings.get('default')) || DEFAULT_SETTINGS;
    setSettings(s);
    document.documentElement.setAttribute('data-theme', s.theme);
    setPrompts((await db.prompts.toArray()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
    setProjects((await db.projects.toArray()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
    setStyles(await db.styles.toArray());
  }, []);

  const refreshProviders = useCallback(async (url?: string) => {
    const res = await fetchAIProviderStatuses(url || settings.backendUrl);
    if (res?.providers) {
      setProviders(res.providers);
    } else {
      setProviders(FALLBACK_PROVIDERS);
    }
  }, [settings.backendUrl]);

  useEffect(() => {
    void loadAll().then(() => refreshProviders(DEFAULT_SETTINGS.backendUrl));
  }, [loadAll, refreshProviders]);

  const handleSavePrompt = async (
    title: string,
    content: string,
    moduleId: ModuleId,
    category: string,
    mode: PromptMode,
    language: AppLanguage
  ) => {
    const now = new Date().toISOString();
    const record: PromptRecord = {
      id: `prompt-${Date.now()}`,
      moduleId,
      title: title.trim() || 'Prompt Baru',
      content,
      mode,
      language,
      tags: [],
      category,
      isFavorite: false,
      heuristicScore: evaluatePromptHeuristically(content),
      createdAt: now,
      updatedAt: now
    };
    await db.prompts.put(record);
    await db.promptVersions.put({
      id: `ver-${Date.now()}`,
      promptId: record.id,
      versionNumber: 1,
      content,
      changeNote: 'Versi awal',
      createdAt: now
    });
    await loadAll();
    notify('Prompt disimpan ke Prompt Library.');
  };

  const handleToggleFavorite = async (id: string) => {
    const item = await db.prompts.get(id);
    if (!item) return;
    await db.prompts.update(id, { isFavorite: !item.isFavorite, updatedAt: new Date().toISOString() });
    await loadAll();
  };

  const handleDeletePrompt = async (id: string) => {
    await db.prompts.delete(id);
    await loadAll();
    notify('Prompt dihapus.');
  };

  const handleAddStyle = async (style: DesignStyleRecord) => {
    await db.styles.put(style);
    await loadAll();
    notify('Style kustom disimpan.');
  };

  const handleDeleteStyle = async (id: string) => {
    await db.styles.delete(id);
    await loadAll();
    notify('Style kustom dihapus.');
  };

  const handleAddProject = async (title: string, domain: string) => {
    const now = new Date().toISOString();
    const project: ProjectRecord = {
      id: `proj-${Date.now()}`,
      title,
      domain: domain || 'Umum',
      summary: 'Proyek kreatif terpadu.',
      status: 'active',
      stages: [
        'Riset materi', 'Penyusunan kerangka', 'Penulisan naskah', 'Pembuatan storyboard',
        'Pembuatan prompt gambar', 'Pembuatan prompt video', 'Pembuatan naskah audio',
        'Penyuntingan', 'Pemeriksaan hasil'
      ].map((t, i) => ({ id: `st-${i + 1}`, title: t, status: 'todo', notes: '' })),
      assets: [],
      createdAt: now,
      updatedAt: now
    };
    await db.projects.put(project);
    await loadAll();
    notify('Proyek baru dibuat.');
  };

  const handleUpdateStage = async (projectId: string, stageId: string, status: ProjectStage['status']) => {
    const proj = await db.projects.get(projectId);
    if (!proj) return;
    const updatedStages = proj.stages.map((s) => (s.id === stageId ? { ...s, status } : s));
    await db.projects.update(projectId, { stages: updatedStages, updatedAt: new Date().toISOString() });
    await loadAll();
  };

  const handleSaveSettings = async (next: AppSettings) => {
    await db.settings.put(next);
    setSettings(next);
    document.documentElement.setAttribute('data-theme', next.theme);
  };

  const handleToggleTheme = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    void handleSaveSettings({ ...settings, theme: nextTheme, updatedAt: new Date().toISOString() });
  };

  return (
    <div className="app-shell">
      <Sidebar active={active} onSelect={setActive} />
      <div className="main-area">
        <TopBar
          theme={settings.theme}
          onToggleTheme={handleToggleTheme}
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
            if (active !== 'prompt-library' && q.trim()) setActive('prompt-library');
          }}
          connectedCount={providers.filter((p) => p.configured).length}
          onNewProject={() => setActive('project-manager')}
        />
        <main className="content">
          {active === 'dashboard' && <DashboardModule prompts={prompts} projects={projects} providers={providers} onNavigate={setActive} />}
          {active === 'prompt-architect' && <PromptArchitectModule onSave={handleSavePrompt} onNotify={notify} />}
          {active === 'scientific-studio' && <ScientificStudioModule onSave={handleSavePrompt} onNotify={notify} />}
          {active === 'education-studio' && <EducationStudioModule onSave={handleSavePrompt} onNotify={notify} />}
          {active === 'video-studio' && <VideoStudioModule onSave={handleSavePrompt} onNotify={notify} />}
          {active === 'image-studio' && <ImageStudioModule onSave={handleSavePrompt} onNotify={notify} />}
          {active === 'infographic-studio' && <InfographicStudioModule onSave={handleSavePrompt} onNotify={notify} />}
          {active === 'audio-studio' && <AudioStudioModule onSave={handleSavePrompt} onNotify={notify} />}
          {active === 'typography-studio' && <TypographyStudioModule />}
          {active === 'design-studio' && <DesignStudioModule styles={styles} onAddStyle={handleAddStyle} onDeleteStyle={handleDeleteStyle} />}
          {active === 'presentation-studio' && <PresentationStudioModule onSave={handleSavePrompt} onNotify={notify} />}
          {active === 'ai-assistant' && <AIAssistantModule settings={settings} providers={providers} onNotify={notify} />}
          {active === 'prompt-library' && (
            <PromptLibraryModule
              prompts={prompts}
              searchQuery={searchQuery}
              onToggleFavorite={handleToggleFavorite}
              onDelete={handleDeletePrompt}
              onReload={loadAll}
              onNotify={notify}
            />
          )}
          {active === 'project-manager' && <ProjectManagerModule projects={projects} onAddProject={handleAddProject} onUpdateStage={handleUpdateStage} />}
          {active === 'settings' && (
            <SettingsModule
              settings={settings}
              providers={providers}
              onSaveSettings={handleSaveSettings}
              onRefreshProviders={() => refreshProviders().then(() => notify('Status koneksi diperbarui.'))}
            />
          )}
        </main>
      </div>
      <MobileNav active={active} onSelect={setActive} />
      <Toast message={toast} />
    </div>
  );
}
