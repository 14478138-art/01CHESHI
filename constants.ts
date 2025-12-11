
import { Project, ProjectSize, Skill } from './types';

export const PORTFOLIO_OWNER = "Alex Chen";
export const PORTFOLIO_ROLE = "Creative Technologist";
export const PORTFOLIO_BIO = "Blurring the line between engineering and art. Specializing in WebGL, React, and Interactive Design.";
export const PORTFOLIO_BIO_ZH = "模糊工程与艺术的界限。专注于 WebGL、React 和交互设计。";

export const SKILLS: Skill[] = [
  { name: 'React/Next.js', level: 95, category: 'frontend' },
  { name: 'WebGL/Three.js', level: 85, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'frontend' },
  { name: 'Node.js', level: 80, category: 'backend' },
  { name: 'UI/UX Design', name_zh: 'UI/UX 设计', level: 75, category: 'design' },
  { name: 'GenAI Integration', name_zh: 'AI 模型集成', level: 70, category: 'tools' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    slug: 'neon-horizon',
    title: 'Neon Horizon',
    title_zh: '霓虹地平线',
    category: 'Immersive Web',
    category_zh: '沉浸式网页',
    description: 'A WebGL-based racing experience running at 60fps in the browser.',
    description_zh: '基于 WebGL 的赛车体验，在浏览器中以 60fps 运行。',
    longDescription: "## The Challenge\nCreating a performant 3D racing game in the browser without relying on heavy game engines.\n\n## The Solution\nUtilized raw WebGL shaders and Three.js for geometry management. The infinite terrain is procedurally generated on the GPU to minimize CPU overhead. A custom post-processing pipeline adds the signature 'retro-wave' bloom and chromatic aberration.\n\n## The Result\nAchieved a stable 60fps on mobile devices and won Site of the Day on Awwwards.",
    longDescription_zh: "## 挑战\n在不依赖大型游戏引擎的情况下，在浏览器中创建一个高性能的 3D 赛车游戏。\n\n## 解决方案\n利用原始 WebGL 着色器和 Three.js 进行几何管理。无限地形在 GPU 上程序化生成，以最大限度地减少 CPU 开销。自定义后处理管道添加了标志性的“复古波”泛光和色差效果。\n\n## 结果\n在移动设备上实现了稳定的 60fps，并获得了 Awwwards 年度最佳网站。",
    imageUrl: 'https://cdn.pixabay.com/video/2020/04/18/36465-410065287_large.mp4',
    mediaType: 'video',
    size: ProjectSize.LARGE,
    techStack: ['Three.js', 'React', 'GLSL'],
    tags: ['WebGL', 'Game Dev', 'Performance'],
    hexColor: '#ff00ff',
    year: '2024'
  },
  {
    id: '2',
    slug: 'zenith-banking',
    title: 'Zenith Banking',
    title_zh: 'Zenith 银行',
    category: 'Fintech UI',
    category_zh: '金融科技界面',
    description: 'A complete overhaul of a banking dashboard focusing on data visualization.',
    description_zh: '专注于数据可视化的银行仪表板全面革新。',
    longDescription: "## Overview\nZenith Banking required a dashboard that could handle real-time stock tickers and complex transaction histories without overwhelming the user.\n\n## UX Approach\nWe adopted a 'progressive disclosure' strategy, where high-level metrics are visible at a glance, and deeper data is revealed upon interaction. Accessibility was a priority, ensuring WCAG AA compliance throughout the color system.",
    longDescription_zh: "## 概览\nZenith Banking 需要一个能够处理实时股票行情和复杂交易历史的仪表板，同时又不会让用户感到不知所措。\n\n## UX 方法\n我们采用了“渐进式披露”策略，即一目了然地显示高级指标，并在交互时显示更深层的数据。无障碍性是重中之重，确保整个颜色系统符合 WCAG AA 标准。",
    imageUrl: 'https://picsum.photos/600/300?random=2',
    mediaType: 'image',
    size: ProjectSize.MEDIUM,
    techStack: ['D3.js', 'TypeScript', 'Tailwind'],
    tags: ['UI/UX', 'Data Viz', 'Fintech'],
    hexColor: '#3b82f6',
    year: '2023'
  },
  {
    id: '3',
    slug: 'aura-app',
    title: 'Aura',
    title_zh: 'Aura 冥想',
    category: 'Mobile App',
    category_zh: '移动应用',
    description: 'Meditation app with generative audio soundscapes.',
    description_zh: '具有生成式音频音景的冥想应用程序。',
    longDescription: "## Sound Design\nThe core of Aura is its audio engine. Unlike traditional loops, Aura uses the Web Audio API to generate unique soundscapes in real-time based on the user's selected mood and duration.\n\n## Implementation\nBuilt with React Native and Expo, utilizing native modules for background audio playback to ensure uninterrupted sessions even when the screen is locked.",
    longDescription_zh: "## 声音设计\nAura 的核心是它的音频引擎。与传统的循环不同，Aura 使用 Web Audio API 根据用户选择的心情和持续时间实时生成独特的音景。\n\n## 实现\n使用 React Native 和 Expo 构建，利用本机模块进行后台音频播放，确保即使在屏幕锁定时也能不间断地进行会话。",
    imageUrl: 'https://picsum.photos/400/800?random=3',
    mediaType: 'image',
    size: ProjectSize.TALL,
    techStack: ['React Native', 'Expo', 'Web Audio API'],
    tags: ['Mobile', 'Audio', 'Generative'],
    hexColor: '#a855f7',
    year: '2024'
  },
  {
    id: '4',
    slug: 'typographic',
    title: 'Typo.graphic',
    title_zh: 'Typo.graphic',
    category: 'Design System',
    category_zh: '设计系统',
    description: 'An open-source typography tool for kinetic text animations.',
    description_zh: '用于动态文本动画的开源排版工具。',
    imageUrl: 'https://picsum.photos/400/400?random=4',
    mediaType: 'image',
    size: ProjectSize.SMALL,
    techStack: ['Framer Motion', 'SVG'],
    tags: ['Open Source', 'Typography', 'Tool'],
    hexColor: '#f43f5e',
    year: '2023'
  },
  {
    id: '5',
    slug: 'ecommerce-3d',
    title: 'E-Commerce 3D',
    title_zh: '3D 电商',
    category: 'E-Commerce',
    category_zh: '电子商务',
    description: 'Product configurator allowing real-time material changes.',
    description_zh: '允许实时更改材质的产品配置器。',
    imageUrl: 'https://picsum.photos/400/400?random=5',
    mediaType: 'image',
    size: ProjectSize.SMALL,
    techStack: ['React Three Fiber', 'Zustand'],
    tags: ['3D', 'E-Commerce', 'Configurator'],
    hexColor: '#fb923c',
    year: '2024'
  },
  {
    id: '6',
    slug: 'nexus-ai',
    title: 'Nexus AI',
    title_zh: 'Nexus AI',
    category: 'Dashboard',
    category_zh: '仪表板',
    description: 'Admin interface for managing LLM fine-tuning pipelines.',
    description_zh: '用于管理 LLM 微调管道的管理界面。',
    imageUrl: 'https://picsum.photos/600/300?random=6',
    mediaType: 'image',
    size: ProjectSize.MEDIUM,
    techStack: ['Next.js', 'Tremor', 'Postgres'],
    tags: ['AI', 'Dashboard', 'Full Stack'],
    hexColor: '#10b981',
    year: '2024'
  }
];

export const GEMINI_SYSTEM_INSTRUCTION = `
You are an AI assistant for ${PORTFOLIO_OWNER}'s portfolio website. 
Your role is to answer visitor questions about Alex, their skills, and their projects.
Be professional yet creative and witty.
Here is the context about Alex and the projects:
Name: ${PORTFOLIO_OWNER}
Role: ${PORTFOLIO_ROLE}
Bio: ${PORTFOLIO_BIO}
Skills: ${JSON.stringify(SKILLS)}
Projects: ${JSON.stringify(PROJECTS.map(p => ({ title: p.title, description: p.description, tech: p.techStack, tags: p.tags })))}

If the user asks in Chinese, respond in Chinese.
If asked about something outside of this scope, politely pivot back to Alex's work or skills.
Keep answers concise (under 100 words) as you are in a chat bubble.
`;
