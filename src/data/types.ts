export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'AI & Systems' | 'Full-Stack Web' | 'DevOps & Security' | 'Mobile & Tools';
  description: string;
  longDescription: string;
  architecture: string[];
  metrics: string[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  accentColor: string;
  image: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: string; // e.g. 'Advanced', 'Expert', 'Specialized'
    icon?: string;
    highlight?: boolean;
  }[];
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: 'Work' | 'Education' | 'Achievement' | 'Project';
  description: string;
  highlights: string[];
  skills: string[];
}

export interface StickyNote {
  id: string;
  author: string;
  role: string;
  avatar: string;
  content: string;
  date: string;
  colorScheme: 'violet' | 'yellow' | 'emerald' | 'cyan' | 'rose' | 'amber';
  likes: number;
  rotation: number;
}

export interface StatMetric {
  label: string;
  value: string;
  subtext: string;
  icon: string;
}
