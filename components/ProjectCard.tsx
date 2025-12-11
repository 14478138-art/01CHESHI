
import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowUpRight, Play, Tag } from 'lucide-react';
import { Project, ProjectSize } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { language } = useLanguage();

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (project.mediaType === 'video' && videoRef.current) {
        videoRef.current.play().catch(e => console.log('Autoplay prevented', e));
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (project.mediaType === 'video' && videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
    }
  };

  const getSpanClass = (size: ProjectSize) => {
    switch (size) {
      case ProjectSize.LARGE:
        return 'md:col-span-2 md:row-span-2';
      case ProjectSize.MEDIUM:
        return 'md:col-span-2 md:row-span-1';
      case ProjectSize.TALL:
        return 'md:col-span-1 md:row-span-2';
      default:
        return 'md:col-span-1 md:row-span-1';
    }
  };

  // Determine localized content
  const title = language === 'zh' && project.title_zh ? project.title_zh : project.title;
  const description = language === 'zh' && project.description_zh ? project.description_zh : project.description;
  const category = language === 'zh' && project.category_zh ? project.category_zh : project.category;

  return (
    <motion.div
      layoutId={`card-container-${project.id}`}
      className={`group relative rounded-3xl bg-surface border border-white/10 overflow-hidden cursor-pointer ${getSpanClass(project.size)}`}
      onMouseMove={onMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 0.98 }}
    >
      {/* Spotlight Effect with dynamic color */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100 z-10"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              ${project.hexColor ? `${project.hexColor}20` : 'rgba(255,255,255,0.1)'},
              transparent 80%
            )
          `,
        }}
      />

      {/* Content Container */}
      <div className="h-full w-full relative flex flex-col">
        {/* Media Background */}
        <div className="absolute inset-0 z-0 bg-neutral-900">
             <motion.div layoutId={`media-${project.id}`} className="w-full h-full">
                {project.mediaType === 'video' ? (
                    <video
                        ref={videoRef}
                        src={project.imageUrl}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        muted
                        loop
                        playsInline
                    />
                ) : (
                    <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                    />
                )}
             </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            
            {/* Play Indicator for Video */}
            {project.mediaType === 'video' && (
                <div className="absolute top-4 left-4 z-10 opacity-70 group-hover:opacity-0 transition-opacity">
                    <div className="bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/10">
                        <Play size={12} fill="white" className="text-white" />
                    </div>
                </div>
            )}
        </div>

        {/* Text Content */}
        <div className="relative z-20 mt-auto p-6 md:p-8 flex flex-col items-start gap-2">
            <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-1 text-[10px] font-medium tracking-wider uppercase text-white/70 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
                    {category}
                </span>
                {/* Render first tag if available */}
                {project.tags && project.tags.length > 0 && (
                     <span className="flex items-center gap-1 px-2 py-1 text-[10px] font-medium tracking-wider uppercase text-white/50 bg-black/20 backdrop-blur-md rounded-full border border-white/5">
                        <Tag size={8} /> {project.tags[0]}
                    </span>
                )}
            </div>
            
            <h3 
                className="text-2xl font-display font-bold text-white transition-colors"
                style={{ color: isHovered && project.hexColor ? project.hexColor : undefined }}
            >
                {title}
            </h3>
            
            <p className="text-sm text-gray-300 line-clamp-2 max-w-[90%]">
                {description}
            </p>

            <div className="flex flex-wrap gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                {project.techStack.map((tech) => (
                    <span key={tech} className="text-xs text-white/60">#{tech}</span>
                ))}
            </div>
        </div>
        
        {/* Top Right Icon */}
        <div className="absolute top-6 right-6 z-20 p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0 group-hover:rotate-45">
            <ArrowUpRight size={20} />
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
