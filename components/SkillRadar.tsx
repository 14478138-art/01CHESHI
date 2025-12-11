import React from 'react';
import { motion } from 'framer-motion';
import { Skill } from '../types';

interface SkillRadarProps {
  skills: Skill[];
}

const SkillRadar: React.FC<SkillRadarProps> = ({ skills }) => {
  // Config
  const size = 300;
  const center = size / 2;
  const radius = (size / 2) - 40;
  const levels = 4; // Number of concentric webs

  // Helper to calculate points
  const getPoint = (value: number, index: number, total: number) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    const distance = (value / 100) * radius;
    return {
      x: center + Math.cos(angle) * distance,
      y: center + Math.sin(angle) * distance,
    };
  };

  // Generate web points
  const webPoints = Array.from({ length: levels }).map((_, levelIndex) => {
    const levelFactor = (levelIndex + 1) / levels;
    return skills.map((_, i) => {
      const { x, y } = getPoint(100 * levelFactor, i, skills.length);
      return `${x},${y}`;
    }).join(' ');
  });

  // Generate data points
  const dataPoints = skills.map((skill, i) => {
    const { x, y } = getPoint(skill.level, i, skills.length);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
      <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        {/* Background Web */}
        {webPoints.map((points, i) => (
          <polygon
            key={i}
            points={points}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.1}
            strokeWidth={1}
            className="text-gray-400"
          />
        ))}

        {/* Axis Lines */}
        {skills.map((_, i) => {
          const { x, y } = getPoint(100, i, skills.length);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="currentColor"
              strokeOpacity={0.1}
              strokeWidth={1}
              className="text-gray-400"
            />
          );
        })}

        {/* Data Shape */}
        <motion.polygon
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.6, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          points={dataPoints}
          fill="rgba(99, 102, 241, 0.2)" // Primary color with opacity
          stroke="#6366f1" // Primary color
          strokeWidth={2}
        />

        {/* Labels */}
        {skills.map((skill, i) => {
          const { x, y } = getPoint(115, i, skills.length); // Push labels out slightly
          return (
            <text
              key={skill.name}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-current text-[10px] md:text-xs font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400"
            >
              {skill.name}
            </text>
          );
        })}
      </svg>
    </div>
  );
};

export default SkillRadar;