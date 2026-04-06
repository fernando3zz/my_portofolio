import React, { useState } from 'react';
import { ExternalLink, Github, ChevronRight, ChevronDown, LayoutGrid, Grid3x3, Clock } from 'lucide-react';
import { workData } from '@/assets/assets';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

const Work = ({ isDarkMode }) => {
  const [activeLayout, setActiveLayout] = useState('grid');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Layout options dengan icons
  const layoutOptions = [
    { 
      id: 'grid', 
      label: 'Grid Cards', 
      subtitle: 'Classic layout',
      icon: LayoutGrid 
    },
    { 
      id: 'bento', 
      label: 'Bento Grid', 
      subtitle: 'Modern asymmetric',
      icon: Grid3x3 
    },
    { 
      id: 'timeline', 
      label: 'Timeline', 
      subtitle: 'Minimal list view',
      icon: Clock 
    }
  ];

  const activeOption = layoutOptions.find(opt => opt.id === activeLayout);

  // Merge workData dengan tags dan links tambahan
  const projects = [
    {
      ...workData[0],
      tags: ["Typescript", "Node.js", "Tailwind"],
      link: 'https://officely-company-web-nando-officely-company-web.vercel.app/',
      github: 'https://github.com/fernando3zz/officely-company.git'
    },
    {
      ...workData[1],
      tags: ["Laravel", "Blade", "Tailwind", "Bootstrap"],
      link: 'https://karomah.e-agendakelas.com/login',
      github: '#'
    },
    {
      ...workData[2],
      tags: ["JavaScript", "API", "Tailwind", "Vite"],
      link: 'https://pokelib-three.vercel.app/',
      github: 'https://github.com/fernando3zz/pokelib'
    },
    {
      ...workData[3],
      tags: ["Vite", "JavaScript", "Tailwind", "API"],
      link: 'https://qoute-random-generator.vercel.app/',
      github: 'https://github.com/fernando3zz/qoute-random-generator'
    },
    {
      ...workData[4],
      tags: ["Vite","React", "JavaScript", "Tailwind",],
      link: 'https://situ-cipanten.vercel.app/',
      github: 'https://github.com/nando1201/SituCipanten'
    }
  ];  

  // Layout components (GridLayout, BentoLayout, TimelineLayout tetap sama seperti sebelumnya)
  const GridLayout = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.02, y: -8 }}
            className={`group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300
              ${isDarkMode 
                ? 'bg-darkHover/30 border border-white/20 hover:bg-darkHover/50 hover:shadow-white/20' 
                : 'bg-white hover:shadow-black/20'
              }`}
          >
            <div className="relative overflow-hidden h-48 bg-gray-100 dark:bg-gray-800">
              {project.bgImage ? (
                <Image 
                  src={project.bgImage} 
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  No Image
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                  <a 
                    href={project.link} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-white text-black py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                  {project.github !== '#' && (
                    <a 
                      href={project.github} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-white text-black py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className={`text-xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {project.title}
              </h3>
              <p className={`mb-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags?.map((tag, i) => (
                  <span 
                    key={i} 
                    className={`px-3 py-1 rounded-full text-xs font-medium
                      ${isDarkMode 
                        ? 'bg-blue-500/20 text-blue-300' 
                        : 'bg-blue-100 text-blue-600'
                      }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const BentoLayout = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.01 }}
          className={`md:col-span-2 md:row-span-2 group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300
            ${isDarkMode 
              ? 'bg-darkHover/30 border border-white/20 hover:shadow-white/20' 
              : 'bg-white'
            }`}
        >
          {projects[0].bgImage && (
            <Image 
              src={projects[0].bgImage} 
              alt={projects[0].title} 
              fill
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 group-hover:opacity-95 transition-opacity">
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex gap-2 mb-3 flex-wrap">
                {projects[0].tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">{projects[0].title}</h3>
              <p className="text-gray-200 mb-4">{projects[0].description}</p>
              <div className="flex gap-3">
                <a 
                  href={projects[0].link}
                  target="_blank"
                  rel="noopener noreferrer" 
                  className="px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2"
                >
                  View Project <ChevronRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {projects.slice(1).map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (idx + 1) * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className={`group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300
              ${isDarkMode 
                ? 'bg-darkHover/30 border border-white/20 hover:shadow-white/20' 
                : 'bg-white'
              }`}
          >
            {project.bgImage && (
              <Image 
                src={project.bgImage} 
                alt={project.title} 
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent">
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-3 line-clamp-2">{project.description}</p>
                <div className="flex gap-2">
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-blue-300 transition-colors"
                  >
                    <ExternalLink size={18} />
                  </a>
                  {project.github !== '#' && (
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-blue-300 transition-colors"
                    >
                      <Github size={18} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const TimelineLayout = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="space-y-8">
        {projects.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.01, x: 4 }}
            className={`group flex gap-6 items-start p-6 rounded-xl transition-all duration-300 cursor-pointer
              ${isDarkMode 
                ? 'hover:bg-darkHover/50 border border-white/10' 
                : 'hover:bg-gray-50'
              }`}
          >
            <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              {idx + 1}
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <h3 className={`text-2xl font-bold mb-2 transition-colors
                    ${isDarkMode 
                      ? 'text-white group-hover:text-blue-400' 
                      : 'text-gray-900 group-hover:text-blue-600'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className={`mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags?.map((tag, i) => (
                      <span 
                        key={i} 
                        className={`px-3 py-1 rounded-full text-xs font-medium
                          ${isDarkMode 
                            ? 'bg-gray-700 text-gray-300' 
                            : 'bg-gray-200 text-gray-700'
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 font-medium transition-colors
                        ${isDarkMode 
                          ? 'text-blue-400 hover:text-blue-300' 
                          : 'text-blue-600 hover:text-blue-700'
                        }`}
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                    {project.github !== '#' && (
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 font-medium transition-colors
                          ${isDarkMode 
                            ? 'text-gray-400 hover:text-gray-300' 
                            : 'text-gray-600 hover:text-gray-700'
                          }`}
                      >
                        <Github size={16} />
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
                
                <div className={`relative w-full md:w-64 h-40 rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300
                  ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}
                >
                  {project.bgImage ? (
                    <Image 
                      src={project.bgImage} 
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                      No Image
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <motion.div 
      id="work"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="w-full px-[12%] py-10 scroll-mt-20"
    >
      {/* Header Section */}
      <div className="text-center mb-8">
        <motion.h4 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-lg font-ovo mb-2"
        >
          My Portfolio
        </motion.h4>
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl font-ovo mb-4"
        >
          Featured Projects
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className={`max-w-2xl mx-auto mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
        >
          Here are some projects I have worked on.
        </motion.p>

        {/* Dropdown Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center"
        >
          <div className="relative w-full max-w-xs">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`w-full px-5 py-3 rounded-xl flex items-center justify-between gap-3 transition-all shadow-md
                ${isDarkMode
                  ? 'bg-darkHover/50 hover:bg-darkHover/70 text-white border border-white/20'
                  : 'bg-white hover:bg-gray-50 text-gray-900 border border-gray-200'
                }`}
            >
              <div className="flex items-center gap-3">
                <activeOption.icon size={20} />
                <div className="text-left">
                  <div className="font-semibold">{activeOption.label}</div>
                  <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {activeOption.subtitle}
                  </div>
                </div>
              </div>
              <ChevronDown 
                size={20} 
                className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={`absolute top-full mt-2 w-full rounded-xl shadow-2xl border overflow-hidden z-20
                    ${isDarkMode
                      ? 'bg-gray-800 border-white/20'
                      : 'bg-white border-gray-200'
                    }`}
                >
                  {layoutOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => {
                        setActiveLayout(option.id);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full px-5 py-3 flex items-center gap-3 transition-colors
                        ${activeLayout === option.id
                          ? isDarkMode
                            ? 'bg-blue-600 text-white'
                            : 'bg-blue-50 text-blue-600'
                          : isDarkMode
                            ? 'hover:bg-gray-700 text-gray-300'
                            : 'hover:bg-gray-50 text-gray-900'
                        }`}
                    >
                      <option.icon size={20} />
                      <div className="text-left flex-1">
                        <div className="font-medium">{option.label}</div>
                        <div className={`text-xs ${
                          activeLayout === option.id
                            ? isDarkMode ? 'text-blue-200' : 'text-blue-500'
                            : isDarkMode ? 'text-gray-500' : 'text-gray-500'
                        }`}>
                          {option.subtitle}
                        </div>
                      </div>
                      {activeLayout === option.id && (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-2 h-2 rounded-full bg-current" 
                        />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Dynamic Layout Display */}
      <div className="max-w-7xl mx-auto mt-12">
        {activeLayout === 'grid' && <GridLayout />}
        {activeLayout === 'bento' && <BentoLayout />}
        {activeLayout === 'timeline' && <TimelineLayout />}
      </div>
    </motion.div>
  );
};

export default Work;