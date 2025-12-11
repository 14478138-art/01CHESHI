
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, Calendar, Code, Play, Hash } from 'lucide-react';
import { Project } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { language } = useLanguage();
  const t = translations[language];

  // Lock body scroll
  useEffect(() => {
    if (project) {
        document.body.style.overflow = 'hidden';
    }
    return () => {
        document.body.style.overflow = '';
    }
  }, [project]);

  if (!project) return null;

  const formatDescription = (text: string) => {
    return text.split('\n').map((line, index) => {
      // Header 2
      if (line.startsWith('## ')) {
        return <h3 key={index} className="text-2xl font-bold mt-8 mb-4 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-800 pb-2">{line.replace('## ', '')}</h3>;
      }
      // Header 3 or Bold
      if (line.startsWith('### ') || line.startsWith('**')) {
        return <strong key={index} className="block text-lg mt-4 mb-2 text-gray-800 dark:text-gray-200">{line.replace(/### |\*\*/g, '')}</strong>;
      }
      // Bullet points
      if (line.trim().startsWith('- ')) {
        return (
            <li key={index} className="ml-4 text-gray-600 dark:text-gray-300 leading-relaxed list-disc marker:text-primary">
                {line.replace('- ', '')}
            </li>
        );
      }
      // Empty lines
      if (line.trim() === '') return <br key={index} />;
      
      // Regular Paragraphs
      return <p key={index} className="mb-4 text-gray-600 dark:text-gray-300 leading-relaxed text-lg font-light">{line}</p>;
    });
  };

  const themeStyle = {
      '--project-color': project.hexColor || '#6366f1'
  } as React.CSSProperties;

  // Localized fields
  const title = language === 'zh' && project.title_zh ? project.title_zh : project.title;
  const description = language === 'zh' && project.description_zh ? project.description_zh : project.description;
  const longDescription = language === 'zh' && project.longDescription_zh ? project.longDescription_zh : project.longDescription;
  const category = language === 'zh' && project.category_zh ? project.category_zh : project.category;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8" style={themeStyle}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 dark:bg-black/90 backdrop-blur-md"
      />
      
      <motion.div
        layoutId={`card-container-${project.id}`}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Gradient Background based on Project Color */}
        <div 
             className="absolute inset-0 z-0 pointer-events-none opacity-10 dark:opacity-20 transition-colors duration-500"
             style={{ background: `linear-gradient(to bottom right, ${project.hexColor}00, ${project.hexColor}40 40%, ${project.hexColor}00)` }}
        />

        <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-50 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors backdrop-blur-md"
        >
            <X size={20} />
        </button>

        {/* Hero Media */}
        <div className="w-full h-[40vh] md:h-[50vh] relative bg-neutral-100 dark:bg-neutral-800 shrink-0">
             <motion.div layoutId={`media-${project.id}`} className="w-full h-full">
                {project.mediaType === 'video' ? (
                    <video 
                        src={project.imageUrl} 
                        className="w-full h-full object-cover" 
                        autoPlay muted loop playsInline
                    />
                ) : (
                    <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        className="w-full h-full object-cover" 
                    />
                )}
             </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0A0A0A] to-transparent opacity-90" />
            
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full max-w-4xl">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <span 
                        className="font-mono text-sm tracking-wider uppercase bg-white/80 dark:bg-white/5 px-3 py-1 rounded-full backdrop-blur-sm border border-gray-200 dark:border-white/10"
                        style={{ color: project.hexColor }}
                    >
                        {category}
                    </span>
                    <h2 className="text-5xl md:text-7xl font-display font-bold text-gray-900 dark:text-white mt-4 drop-shadow-lg leading-tight">
                        {title}
                    </h2>
                </motion.div>
            </div>
        </div>

        {/* Content Section */}
        <div className="relative z-10 flex flex-col md:flex-row p-8 md:p-12 gap-12 bg-white/50 dark:bg-[#0A0A0A]/50 backdrop-blur-sm">
            {/* Main Text */}
            <div className="flex-1">
                 <div className="max-w-none">
                     <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 leading-relaxed font-light mb-12 border-l-4 pl-6" style={{ borderColor: project.hexColor }}>
                        {description}
                     </p>
                     
                     <div className="prose dark:prose-invert max-w-none">
                        {longDescription 
                            ? formatDescription(longDescription) 
                            : <p className="text-gray-500 italic">{t.modal.coming_soon}</p>
                        }
                     </div>
                 </div>
            </div>

            {/* Sidebar */}
            <div className="w-full md:w-80 shrink-0 space-y-8">
                {/* Timeline */}
                <div className="p-6 rounded-2xl bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
                     <div className="flex items-center gap-2 mb-4 text-gray-900 dark:text-white font-semibold">
                        <Calendar size={18} />
                        <span>{t.modal.timeline}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 font-mono">{project.year}</p>
                </div>

                {/* Tech Stack */}
                <div className="p-6 rounded-2xl bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
                     <div className="flex items-center gap-2 mb-4 text-gray-900 dark:text-white font-semibold">
                        <Code size={18} />
                        <span>{t.modal.tech_stack}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                            <span key={tech} className="px-3 py-1.5 bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-lg text-xs md:text-sm text-gray-700 dark:text-gray-300 font-medium">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Tags */}
                 <div className="p-6 rounded-2xl bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
                     <div className="flex items-center gap-2 mb-4 text-gray-900 dark:text-white font-semibold">
                        <Hash size={18} />
                        <span>{t.modal.tags}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <span 
                                key={tag} 
                                className="px-3 py-1.5 bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-full text-xs md:text-sm font-medium"
                                style={{ color: project.hexColor, borderColor: `${project.hexColor}40` }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <a 
                    href={project.link || "#"} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full items-center justify-center gap-2 px-6 py-4 text-white dark:text-black font-semibold rounded-xl hover:scale-105 transition-transform shadow-lg shadow-gray-900/20 dark:shadow-white/20"
                    style={{ backgroundColor: project.hexColor ? project.hexColor : (document.documentElement.classList.contains('dark') ? 'white' : 'black') }}
                >
                    {t.modal.view_live}
                    <ExternalLink size={18} className="group-hover:rotate-45 transition-transform" />
                </a>
            </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectModal;
