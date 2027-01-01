import type { ModuleId } from '@acps/shared';

export interface NavItemDef {
  id: ModuleId;
  label: string;
  group: 'Utama' | 'Studio Kreatif' | 'Manajemen';
}

export const NAV_ITEMS: NavItemDef[] = [
  { id: 'dashboard', label: 'Dashboard', group: 'Utama' },
  { id: 'prompt-architect', label: 'Prompt Architect', group: 'Utama' },
  { id: 'ai-assistant', label: 'AI Assistant', group: 'Utama' },

  { id: 'scientific-studio', label: 'Scientific Studio', group: 'Studio Kreatif' },
  { id: 'education-studio', label: 'Education Studio', group: 'Studio Kreatif' },
  { id: 'video-studio', label: 'Video Studio', group: 'Studio Kreatif' },
  { id: 'image-studio', label: 'Image Studio', group: 'Studio Kreatif' },
  { id: 'infographic-studio', label: 'Infographic Studio', group: 'Studio Kreatif' },
  { id: 'audio-studio', label: 'Audio Studio', group: 'Studio Kreatif' },
  { id: 'typography-studio', label: 'Typography Studio', group: 'Studio Kreatif' },
  { id: 'design-studio', label: 'Design Studio', group: 'Studio Kreatif' },
  { id: 'presentation-studio', label: 'Presentation Studio', group: 'Studio Kreatif' },

  { id: 'prompt-library', label: 'Prompt Library', group: 'Manajemen' },
  { id: 'project-manager', label: 'Project Manager', group: 'Manajemen' },
  { id: 'settings', label: 'Settings', group: 'Manajemen' }
];
