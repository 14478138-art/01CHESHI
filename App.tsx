import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail, Download, ArrowDown, Command } from 'lucide-react';
import { PORTFOLIO_BIO, PORTFOLIO_BIO_ZH, PORTFOLIO_OWNER, SKILLS } from './constants';
import { Project } from './types';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import ChatWidget from './components/ChatWidget';
import ThemeToggle from './components/ThemeToggle';
import LanguageToggle from './components/LanguageToggle';
import SkillRadar from './components/SkillRadar';
import AdminDashboard from './components/AdminDashboard';
import { projectService } from './services/projectService';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { translations } from './translations';

// Component for Staggered Character Reveal (Dynamic Typography)
const RevealText = ({ text, className, delay = 0 }: { text: string, className?: string, delay?: number }) => {
    const chars = text.split("");
    return (
        <div className={`overflow-hidden flex flex-wrap ${className}`}>
            {chars.map((char, index) => (
                <motion.span
                    key={index}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                        duration: 0.8,
                        ease: [0.2, 0.65, 0.3, 0.9],
                        delay: delay + index * 0.05
                    }}
                    className="inline-block"
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </div>
    );
};

const MainApp = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const t = translations[language];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Load projects from service
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await projectService.getAll();
    setProjects(data);
  };

  // Parallax transforms for background blobs
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 300]);

  // Background Animation Elements
  const Background = () => (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-neutral-50 dark:bg-background transition-colors duration-500">
      <motion.div style={{ y: y1 }} className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] opacity-40 dark:opacity-20 animate-blob" />
      <motion.div style={{ y: y2 }} className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px] opacity-40 dark:opacity-20 animate-blob animation-delay-2000" />
      <motion.div style={{ y: y3 }} className="absolute top-[40%] left-[40%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[100px] opacity-30 animate-blob animation-delay-4000" />
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-125" />
    </div>
  );

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div ref={containerRef} className="min-h-screen text-gray-900 dark:text-white selection:bg-primary/30 relative transition-colors duration-500 font-sans">
      <Background />
      
      {/* Navigation / Header */}
      <header className="fixed top-0 left-0 right-0 z-40 p-6 md:p-8 flex justify-between items-center pointer-events-none">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-auto flex items-center gap-2"
        >
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
            <h1 className="text-xl font-display font-bold tracking-tight text-gray-900 dark:text-white">LUMINA</h1>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2 md:gap-4 pointer-events-auto bg-white/50 dark:bg-black/20 backdrop-blur-md p-2 rounded-full border border-gray-200 dark:border-white/10"
        >
             <div className="flex gap-2 pr-4 border-r border-gray-300 dark:border-white/20 pl-2 hidden sm:flex">
                <a href="#" className="p-2 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"><Github size={18} /></a>
                <a href="#" className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-400 transition-colors"><Twitter size={18} /></a>
                <a href="#" className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"><Linkedin size={18} /></a>
             </div>
             <div className="flex gap-2">
                 <LanguageToggle />
                 <ThemeToggle />
             </div>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 pt-40 pb-24 max-w-7xl">
        
        {/* Hero Section */}
        <section className="mb-32 flex flex-col items-start min-h-[70vh] justify-center relative">
          <div className="max-w-[90vw]">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-block px-4 py-1.5 mb-8 border border-accent/30 bg-accent/5 dark:bg-accent/10 rounded-full text-accent text-xs font-mono tracking-widest uppercase backdrop-blur-sm"
            >
                {t.hero.badge}
            </motion.div>
            
            <div className="mb-8">
                <RevealText 
                    text={t.hero.role_1} 
                    className="text-6xl md:text-8xl lg:text-[9rem] leading-[0.85] font-display font-bold tracking-tighter text-gray-900 dark:text-white mix-blend-exclusion dark:mix-blend-normal"
                />
                <RevealText 
                    text={t.hero.role_2} 
                    className="text-6xl md:text-8xl lg:text-[9rem] leading-[0.85] font-display font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-accent"
                    delay={0.4}
                />
            </div>
            
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl font-light"
            >
              {language === 'zh' ? PORTFOLIO_BIO_ZH : PORTFOLIO_BIO}
            </motion.p>

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-12 flex items-center gap-4"
            >
               <button 
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group relative px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-black font-semibold rounded-full overflow-hidden transition-all hover:scale-105"
               >
                 <span className="relative z-10 flex items-center gap-2">{t.hero.btn_work} <ArrowDown size={18} /></span>
                 <div className="absolute inset-0 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
               </button>
            </motion.div>
          </div>
        </section>

        {/* Bento Grid */}
        <section id="work" className="mb-32 scroll-mt-24">
            <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={itemVariants}
                className="flex items-end justify-between mb-12"
            >
                <h3 className="text-4xl font-display font-bold text-gray-900 dark:text-white">{t.sections.selected_works}</h3>
                <span className="hidden md:block text-gray-500 dark:text-gray-400 font-mono text-sm">(0{projects.length})</span>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[350px]">
                {projects.map((project, index) => (
                    <ProjectCard 
                        key={project.id} 
                        project={project} 
                        onClick={setSelectedProject} 
                    />
                ))}
            </div>
        </section>

        {/* About / Skills Section */}
        <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white/50 dark:bg-white/5 rounded-[40px] p-8 md:p-16 border border-white/20 dark:border-white/10 backdrop-blur-xl"
        >
            <div>
                 <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 text-gray-900 dark:text-white">
                    {t.sections.beyond_code}
                 </h3>
                 <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                    {t.about.description}
                 </p>
                 
                 <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary/10 text-primary">
                            <Download size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white">{t.about.resume_title}</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{t.about.resume_desc}</p>
                            <a href="#" className="text-sm font-medium text-primary hover:underline">{t.about.resume_btn}</a>
                        </div>
                    </div>
                 </div>
            </div>
            
            <div className="flex justify-center items-center py-8">
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent blur-[60px] opacity-20" />
                    <SkillRadar skills={SKILLS} />
                </div>
            </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={itemVariants}
            className="mt-32 mb-12 text-center"
        >
             <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 text-gray-900 dark:text-white whitespace-pre-line">
                 {t.sections.contact}
             </h2>
             <a href="mailto:hello@lumina.dev" className="inline-flex items-center gap-2 text-xl md:text-2xl text-primary hover:text-accent transition-colors font-mono">
                <Mail /> hello@lumina.dev
             </a>
        </motion.section>

      </main>
      
      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-white/5 py-12 relative z-10 bg-gray-50 dark:bg-[#030303] transition-colors">
        <div className="container mx-auto px-4 flex flex-col items-center">
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">© {new Date().getFullYear()} {PORTFOLIO_OWNER}. {t.footer.rights}</p>
            
            {/* Command Center Trigger */}
            <button 
                onClick={() => setIsAdminOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-200 dark:bg-white/5 text-xs text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white transition-colors"
            >
                <Command size={10} />
                <span>{t.nav.studio}</span>
            </button>
        </div>
      </footer>

      {/* Interactive Components */}
      <ChatWidget />
      
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAdminOpen && (
            <AdminDashboard 
                isOpen={isAdminOpen} 
                onClose={() => setIsAdminOpen(false)}
                onUpdate={loadData}
            />
        )}
      </AnimatePresence>
    </div>
  );
};

const App = () => (
  <LanguageProvider>
    <MainApp />
  </LanguageProvider>
);

export default App;