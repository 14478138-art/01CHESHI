
export enum ProjectSize {
  SMALL = 'small',   // 1x1
  MEDIUM = 'medium', // 2x1 (horizontal)
  TALL = 'tall',     // 1x2 (vertical)
  LARGE = 'large',   // 2x2
}

export interface Project {
  id: string;
  slug: string; // URL friendly identifier
  title: string;
  title_zh?: string; // Chinese Title
  category: string; // Main category
  category_zh?: string; // Chinese Category
  description: string;
  description_zh?: string; // Chinese Description
  longDescription?: string; // Rich text/Markdown content
  longDescription_zh?: string; // Chinese Rich text
  imageUrl: string;
  mediaType?: 'image' | 'video';
  size: ProjectSize;
  techStack: string[];
  tags: string[]; // Detailed categories (e.g., UI, UX, 3D)
  hexColor?: string; // Project theme color
  year: string;
  link?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export interface Skill {
  name: string;
  name_zh?: string;
  level: number; // 0 to 100
  category: 'frontend' | 'backend' | 'design' | 'tools';
}
