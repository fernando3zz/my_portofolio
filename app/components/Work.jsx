import React, { useState } from 'react';
import { ExternalLink, Github, ChevronRight } from 'lucide-react';
import { workData } from '@/assets/assets';
import Image from 'next/image';

const Work = () => {
  const [activeLayout, setActiveLayout] = useState('grid');

  // Merge workData dengan tags dan links tambahan
  const projects = [
    {
      ...workData[0], // Officely
      tags: ["Typescript", "Node.js", "Tailwind"],
      link: 'https://officely-company-web-nando-officely-company-web.vercel.app/',
      github: 'https://github.com/fernando3zz/officely-company.git'
    },
    {
      ...workData[1], // Karomah
      tags: ["Laravel", "Blade", "Tailwind", "Bootstrap"],
      link: 'https://karomah.e-agendakelas.com/login',
      github: '#'
    },
    {
      ...workData[2], // PokeLib
      tags: ["JavaScript", "API", "Tailwind", "Vite"],
      link: 'https://pokelib-three.vercel.app/',
      github: 'https://github.com/fernando3zz/pokelib'
    },
    {
      ...workData[3], // Quote Random
      tags: ["Vite", "JavaScript", "Tailwind", "API"],
      link: 'https://qoute-random-generator.vercel.app/', // Fixed typo
      github: 'https://github.com/fernando3zz/qoute-random-generator' // Fixed typo
    }
  ];

  // Layout 1: Grid Cards dengan Hover Effect
  const GridLayout = () => (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Berikut adalah beberapa project yang telah saya kerjakan
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div 
            key={idx}
            className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative overflow-hidden h-48 bg-gray-100">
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
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4 text-sm">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags?.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Layout 2: Bento Grid (Modern Asymmetric)
  const BentoLayout = () => (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">My Work</h2>
        <p className="text-gray-600">Koleksi project terbaik saya</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
        {/* Large Featured */}
        <div className="md:col-span-2 md:row-span-2 group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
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
        </div>

        {/* Small Cards */}
        {projects.slice(1).map((project, idx) => (
          <div key={idx} className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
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
          </div>
        ))}
      </div>
    </div>
  );

  // Layout 3: Timeline/List View
  const TimelineLayout = () => (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Project Timeline</h2>
        <p className="text-gray-600">Perjalanan project saya dari waktu ke waktu</p>
      </div>
      
      <div className="space-y-8">
        {projects.map((project, idx) => (
          <div key={idx} className="group flex gap-6 items-start hover:bg-gray-50 p-6 rounded-xl transition-colors duration-300">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              {idx + 1}
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags?.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                    {project.github !== '#' && (
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-700 font-medium"
                      >
                        <Github size={16} />
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
                
                <div className="relative w-full md:w-64 h-40 rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300 bg-gray-100">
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
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      {/* Layout Selector */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h1 className="text-2xl font-bold mb-4">Pilih Style Layout Project</h1>
          <p className="text-gray-600 mb-6">Klik button di bawah untuk melihat berbagai style tampilan project</p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setActiveLayout('grid')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeLayout === 'grid'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Grid Cards (Classic)
            </button>
            <button
              onClick={() => setActiveLayout('bento')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeLayout === 'bento'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Bento Grid (Modern)
            </button>
            <button
              onClick={() => setActiveLayout('timeline')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeLayout === 'timeline'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Timeline (Minimal)
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Layout Display */}
      <div className="max-w-7xl mx-auto">
        {activeLayout === 'grid' && <GridLayout />}
        {activeLayout === 'bento' && <BentoLayout />}
        {activeLayout === 'timeline' && <TimelineLayout />}
      </div>

      {/* Tips Section */}
      <div className="max-w-7xl mx-auto mt-16 bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-2xl font-bold mb-4">💡 Tips Menampilkan Project</h3>
        <div className="grid md:grid-cols-2 gap-6 text-gray-700">
          <div>
            <h4 className="font-bold mb-2">✅ Yang Harus Ada:</h4>
            <ul className="space-y-2 text-sm">
              <li>• <strong>Screenshot/Gambar</strong> berkualitas tinggi</li>
              <li>• <strong>Judul</strong> yang jelas dan menarik</li>
              <li>• <strong>Deskripsi singkat</strong> (1-2 kalimat)</li>
              <li>• <strong>Tech stack</strong> yang digunakan</li>
              <li>• <strong>Link demo</strong> dan source code</li>
              <li>• <strong>Hover effects</strong> untuk interaktivitas</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">🎨 Rekomendasi Design:</h4>
            <ul className="space-y-2 text-sm">
              <li>• Gunakan <strong>3-6 project terbaik</strong> saja</li>
              <li>• Urutkan dari yang paling <strong>impressive</strong></li>
              <li>• Pakai <strong>gambar real</strong>, bukan placeholder</li>
              <li>• <strong>Responsive</strong> di mobile & desktop</li>
              <li>• Tambahkan <strong>animasi smooth</strong> saat hover</li>
              <li>• Gunakan <strong>whitespace</strong> yang cukup</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;