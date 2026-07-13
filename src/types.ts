import { ReactNode } from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl: string;
  category: 'frontend' | 'backend' | 'fullstack' | 'system';
  featured: boolean;
  demoMetrics?: {
    label: string;
    value: string;
  }[];
}

export interface SkillGroup {
  category: string;
  icon: string;
  skills: {
    name: string;
    level: number; // 0-100
    icon: string;
  }[];
}

export interface TerminalLog {
  input?: string;
  output: string | ReactNode;
  type: 'input' | 'system' | 'success' | 'error';
  timestamp: string;
}
