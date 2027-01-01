import type { ModuleId } from '@acps/shared';
import {
  LayoutDashboard, Sparkles, MessageSquare, BookOpen, GraduationCap,
  Video, Image, BarChart3, Mic, Type, Palette, Presentation,
  Library, FolderKanban, Settings
} from 'lucide-react';
import { NAV_ITEMS } from './navItems';

const ICONS: Record<ModuleId, JSX.Element> = {
  dashboard: <LayoutDashboard size={16} />,
  'prompt-architect': <Sparkles size={16} />,
  'ai-assistant': <MessageSquare size={16} />,
  'scientific-studio': <BookOpen size={16} />,
  'education-studio': <GraduationCap size={16} />,
  'video-studio': <Video size={16} />,
  'image-studio': <Image size={16} />,
  'infographic-studio': <BarChart3 size={16} />,
  'audio-studio': <Mic size={16} />,
  'typography-studio': <Type size={16} />,
  'design-studio': <Palette size={16} />,
  'presentation-studio': <Presentation size={16} />,
  'prompt-library': <Library size={16} />,
  'project-manager': <FolderKanban size={16} />,
  settings: <Settings size={16} />
};

interface SidebarProps {
  active: ModuleId;
  onSelect: (id: ModuleId) => void;
}

export function Sidebar({ active, onSelect }: SidebarProps) {
  const groups: Array<'Utama' | 'Studio Kreatif' | 'Manajemen'> = ['Utama', 'Studio Kreatif', 'Manajemen'];

  return (
    <aside className="sidebar" aria-label="Navigasi Utama">
      <div className="brand">
        <div className="brand-mark">AI</div>
        <div>
          <div className="brand-title">AI CREATIVE<br />PROMPT STUDIO</div>
          <div className="brand-sub">Modular Edition</div>
        </div>
      </div>

      {groups.map((group) => (
        <div className="nav-group" key={group}>
          <div className="nav-group-label">{group}</div>
          {NAV_ITEMS.filter((item) => item.group === group).map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${active === item.id ? 'active' : ''}`}
              onClick={() => onSelect(item.id)}
            >
              {ICONS[item.id]}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      ))}
    </aside>
  );
}
