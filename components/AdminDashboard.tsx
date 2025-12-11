
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Trash2, Plus, LayoutGrid, RotateCcw, Tag } from 'lucide-react';
import { Project, ProjectSize } from '../types';
import { projectService } from '../services/projectService';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

const emptyProject: Project = {
  id: '',
  slug: '',
  title: 'New Project',
  category: 'Web Design',
  description: '',
  longDescription: '',
  imageUrl: 'https://picsum.photos/600/400',
  mediaType: 'image',
  size: ProjectSize.MEDIUM,
  techStack: [],
  tags: [],
  hexColor: '#6366f1',
  year: new Date().getFullYear().toString()
};

const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose, onUpdate }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Project>(emptyProject);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadProjects();
    }
  }, [isOpen]);

  const loadProjects = async () => {
    const data = await projectService.getAll();
    setProjects(data);
  };

  const handleSelect = (project: Project) => {
    setSelectedId(project.id);
    setFormData({ ...project });
  };

  const handleCreateNew = () => {
    const newId = Date.now().toString();
    const newProject = { ...emptyProject, id: newId };
    setSelectedId(newId);
    setFormData(newProject);
  };

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    // Check if current slug matches the auto-generated version of the OLD title (or is empty)
    // If so, update it. If user manually changed slug, leave it alone.
    const currentSlugIsAuto = formData.slug === '' || formData.slug === generateSlug(formData.title);
    
    setFormData(prev => ({
      ...prev,
      title: newTitle,
      slug: currentSlugIsAuto ? generateSlug(newTitle) : prev.slug
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    await projectService.save(formData);
    await loadProjects();
    onUpdate();
    setIsSaving(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      if (selectedId) {
        await projectService.delete(selectedId);
        await loadProjects();
        onUpdate();
        setSelectedId(null);
      }
    }
  };

  const handleReset = async () => {
    if (window.confirm('Reset all data to defaults? This cannot be undone.')) {
        await projectService.reset();
        await loadProjects();
        onUpdate();
        setSelectedId(null);
    }
  }

  // Tag helpers
  const addTag = (tag: string) => {
    if (!formData.tags.includes(tag)) {
        setFormData(prev => ({ ...prev, tags: [...prev.tags, tag] }));
    }
  };
  const removeTag = (tag: string) => {
    setFormData(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }));
  };

  const addTech = (tech: string) => {
    if (!formData.techStack.includes(tech)) {
        setFormData(prev => ({ ...prev, techStack: [...prev.techStack, tech] }));
    }
  };
  const removeTech = (tech: string) => {
    setFormData(prev => ({ ...prev, techStack: prev.techStack.filter(t => t !== tech) }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-[#0A0A0A] w-full max-w-6xl h-[85vh] rounded-2xl shadow-2xl border border-gray-200 dark:border-white/10 flex overflow-hidden"
      >
        {/* Sidebar */}
        <div className="w-64 border-r border-gray-200 dark:border-white/10 flex flex-col bg-gray-50 dark:bg-black/20">
            <div className="p-4 border-b border-gray-200 dark:border-white/10 flex justify-between items-center">
                <h2 className="font-display font-bold text-gray-900 dark:text-white">Studio</h2>
                <div className="flex gap-1">
                    <button onClick={handleReset} className="p-1.5 text-gray-500 hover:text-red-500 transition-colors" title="Reset Data">
                        <RotateCcw size={16} />
                    </button>
                    <button onClick={handleCreateNew} className="p-1.5 text-primary hover:bg-primary/10 rounded-lg transition-colors">
                        <Plus size={18} />
                    </button>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {projects.map(p => (
                    <button
                        key={p.id}
                        onClick={() => handleSelect(p)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                            selectedId === p.id 
                            ? 'bg-primary text-white' 
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/5'
                        }`}
                    >
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.hexColor || '#ccc' }} />
                        <span className="truncate">{p.title}</span>
                    </button>
                ))}
            </div>
        </div>

        {/* Main Editor */}
        <div className="flex-1 flex flex-col h-full bg-white dark:bg-[#0A0A0A]">
            {selectedId ? (
                <>
                    {/* Toolbar */}
                    <div className="p-4 border-b border-gray-200 dark:border-white/10 flex justify-between items-center bg-white dark:bg-[#0A0A0A]">
                        <h3 className="font-medium text-gray-500 dark:text-gray-400">Editing: <span className="text-gray-900 dark:text-white">{formData.title}</span></h3>
                        <div className="flex gap-2">
                            <button 
                                onClick={handleDelete}
                                className="px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
                            >
                                <Trash2 size={16} /> Delete
                            </button>
                            <button 
                                onClick={handleSave}
                                disabled={isSaving}
                                className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-lg shadow-primary/20"
                            >
                                <Save size={16} /> {isSaving ? 'Saving...' : 'Publish'}
                            </button>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="flex-1 overflow-y-auto p-6 md:p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Title</label>
                                    <input 
                                        type="text" 
                                        value={formData.title}
                                        onChange={handleTitleChange}
                                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Slug</label>
                                    <input 
                                        type="text" 
                                        value={formData.slug}
                                        onChange={(e) => setFormData({...formData, slug: e.target.value})}
                                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-2 text-gray-900 dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Category</label>
                                    <input 
                                        type="text" 
                                        value={formData.category}
                                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                                <div className="flex gap-4">
                                     <div className="flex-1">
                                        <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Grid Size</label>
                                        <select 
                                            value={formData.size}
                                            onChange={(e) => setFormData({...formData, size: e.target.value as ProjectSize})}
                                            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                        >
                                            <option value={ProjectSize.SMALL}>Small (1x1)</option>
                                            <option value={ProjectSize.MEDIUM}>Medium (2x1)</option>
                                            <option value={ProjectSize.TALL}>Tall (1x2)</option>
                                            <option value={ProjectSize.LARGE}>Large (2x2)</option>
                                        </select>
                                    </div>
                                    <div className="w-24">
                                         <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Theme Color</label>
                                         <div className="flex items-center gap-2 h-[42px] bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-2">
                                            <input 
                                                type="color" 
                                                value={formData.hexColor}
                                                onChange={(e) => setFormData({...formData, hexColor: e.target.value})}
                                                className="w-8 h-8 rounded cursor-pointer bg-transparent border-none"
                                            />
                                            <span className="text-xs font-mono text-gray-500">{formData.hexColor}</span>
                                         </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Image URL</label>
                                    <input 
                                        type="text" 
                                        value={formData.imageUrl}
                                        onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-2 text-gray-900 dark:text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Media Type</label>
                                    <select 
                                        value={formData.mediaType}
                                        onChange={(e) => setFormData({...formData, mediaType: e.target.value as 'image'|'video'})}
                                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="image">Image</option>
                                        <option value="video">Video</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Tags (Press Enter)</label>
                                    <input 
                                        type="text" 
                                        placeholder="Add tag..."
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault();
                                                addTag(e.currentTarget.value);
                                                e.currentTarget.value = '';
                                            }
                                        }}
                                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary mb-2"
                                    />
                                    <div className="flex flex-wrap gap-2">
                                        {formData.tags.map(tag => (
                                            <span key={tag} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-accent/10 text-accent text-xs">
                                                {tag}
                                                <button onClick={() => removeTag(tag)} className="hover:text-white"><X size={12} /></button>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                 <div>
                                    <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Tech Stack (Press Enter)</label>
                                    <input 
                                        type="text" 
                                        placeholder="Add tech..."
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault();
                                                addTech(e.currentTarget.value);
                                                e.currentTarget.value = '';
                                            }
                                        }}
                                        className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary mb-2"
                                    />
                                    <div className="flex flex-wrap gap-2">
                                        {formData.techStack.map(tech => (
                                            <span key={tech} className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-primary/10 text-primary text-xs">
                                                {tech}
                                                <button onClick={() => removeTech(tech)} className="hover:text-white"><X size={12} /></button>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Short Description</label>
                                <textarea 
                                    rows={2}
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>
                             <div>
                                <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">Case Study (Markdown)</label>
                                <textarea 
                                    rows={12}
                                    value={formData.longDescription}
                                    onChange={(e) => setFormData({...formData, longDescription: e.target.value})}
                                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="## Overview&#10;Describe the project..."
                                />
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-400 flex-col gap-4">
                    <LayoutGrid size={48} className="opacity-20" />
                    <p>Select a project from the sidebar to edit</p>
                </div>
            )}
        </div>

        {/* Close Button */}
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 rounded-full transition-colors text-gray-900 dark:text-white z-10"
        >
            <X size={20} />
        </button>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
