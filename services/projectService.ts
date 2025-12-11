
import { Project } from '../types';
import { PROJECTS as DEFAULT_PROJECTS } from '../constants';

const STORAGE_KEY = 'lumina_projects';

// Helper to delay execution to simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const projectService = {
  // Fetch all projects (Simulates fetching from Sanity)
  getAll: async (): Promise<Project[]> => {
    await delay(300); // Simulate network
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to parse projects from storage', e);
    }
    // Fallback to constants if nothing in storage
    return DEFAULT_PROJECTS;
  },

  // Get single project
  getById: async (id: string): Promise<Project | undefined> => {
    const projects = await projectService.getAll();
    return projects.find(p => p.id === id);
  },

  // Save or Update a project
  save: async (project: Project): Promise<Project> => {
    await delay(500);
    const projects = await projectService.getAll();
    const index = projects.findIndex(p => p.id === project.id);
    
    let newProjects;
    if (index >= 0) {
      newProjects = [...projects];
      newProjects[index] = project;
    } else {
      newProjects = [...projects, project];
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProjects));
    return project;
  },

  // Delete a project
  delete: async (id: string): Promise<void> => {
    await delay(300);
    const projects = await projectService.getAll();
    const newProjects = projects.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProjects));
  },

  // Reset to default data
  reset: async (): Promise<Project[]> => {
    await delay(300);
    localStorage.removeItem(STORAGE_KEY);
    return DEFAULT_PROJECTS;
  }
};
