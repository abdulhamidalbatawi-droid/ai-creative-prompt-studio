export type AppLanguage = 'id' | 'ar' | 'en';
export type ThemeMode = 'dark' | 'light';
export type PromptMode = 'basic' | 'advanced' | 'expert';
export type AIProviderId = 'gemini' | 'openai' | 'claude' | 'elevenlabs';

export type ModuleId =
  | 'dashboard'
  | 'prompt-architect'
  | 'scientific-studio'
  | 'education-studio'
  | 'video-studio'
  | 'image-studio'
  | 'infographic-studio'
  | 'audio-studio'
  | 'typography-studio'
  | 'design-studio'
  | 'presentation-studio'
  | 'ai-assistant'
  | 'prompt-library'
  | 'project-manager'
  | 'settings';

export interface HeuristicEvaluation {
  clarity: number;
  completeness: number;
  context: number;
  specificity: number;
  constraints: number;
  outputDefinition: number;
  sourceReliability: number;
  average: number;
  notes: string[];
  disclaimer: string;
}

export interface StructuredPromptInput {
  role: string;
  objective: string;
  context: string;
  inputMaterials: string;
  instructions: string;
  workflow: string;
  outputFormat: string;
  constraints: string;
  qualityRequirements: string;
  validationCriteria: string;
  mode?: PromptMode;
  language?: AppLanguage;
  targetModel?: string;
  includeIslamicStandards?: boolean;
  islamicDiscipline?: string;
}

export interface PromptRecord {
  id: string;
  projectId?: string;
  moduleId: ModuleId;
  title: string;
  content: string;
  mode: PromptMode;
  language: AppLanguage;
  tags: string[];
  category: string;
  isFavorite: boolean;
  heuristicScore: HeuristicEvaluation;
  createdAt: string;
  updatedAt: string;
}

export interface PromptVersionRecord {
  id: string;
  promptId: string;
  versionNumber: number;
  content: string;
  changeNote: string;
  createdAt: string;
}

export interface DesignStyleRecord {
  id: string;
  name: string;
  description: string;
  palette: string[];
  typography: string;
  composition: string;
  ornament: string;
  visualCharacter: string;
  recommendedUse: string;
  isCustom: boolean;
}

export interface ProjectStage {
  id: string;
  title: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  linkedPromptId?: string;
  notes: string;
}

export interface ProjectAsset {
  id: string;
  name: string;
  type: 'image' | 'video' | 'audio' | 'document' | 'reference';
  uri: string;
  createdAt: string;
}

export interface ProjectRecord {
  id: string;
  title: string;
  domain: string;
  summary: string;
  status: 'active' | 'paused' | 'completed';
  stages: ProjectStage[];
  assets: ProjectAsset[];
  createdAt: string;
  updatedAt: string;
}

export interface ReferenceRecord {
  id: string;
  projectId?: string;
  title: string;
  author: string;
  locator: string;
  verificationStatus: 'verified' | 'unverified';
  notes: string;
}

export interface UsageLogRecord {
  id: string;
  providerId: AIProviderId;
  modelId: string;
  status: 'success' | 'error';
  message: string;
  createdAt: string;
}

export interface AppSettings {
  id: string;
  theme: ThemeMode;
  language: AppLanguage;
  defaultArabicFont: string;
  defaultLatinFont: string;
  defaultFontSize: number;
  defaultProvider: AIProviderId;
  defaultModel: string;
  backendUrl: string;
  requestTimeoutMs: number;
  privacyConsentExternalAI: boolean;
  updatedAt: string;
}

export interface AIProviderStatus {
  id: AIProviderId;
  displayName: string;
  configured: boolean;
  capabilities: string[];
  models: string[];
  message: string;
}
