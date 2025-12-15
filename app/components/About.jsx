import Image from 'next/image';
import React from 'react';
import { assets } from '@/assets/assets';
import { motion } from 'motion/react';

const educationData = [
  {
    id: 1,
    institution: 'Universitas Komputer Indonesia (UNIKOM)',
    degree: 'Sarjana Teknik Informatika',
    period: '2025 - Now',
    location: 'Bandung, Indonesia',
    status: 'Current',
    description: "Mahasiswa Sarjana Teknik Informatika dengan fokus pada pengembangan perangkat lunak, algoritma, dan struktur data.",
    isGraduated: false
  },
  {
    id: 2,
    institution: 'SMK Negeri 1 Majalengka',
    degree: 'Rpl (Rekayasa Perangkat Lunak) ',
    period: '2022 - 2025',
    location: 'Majalengka, Indonesia',
    status: 'Graduated',
    description: 'Lulusan program Rekayasa Perangkat Lunak (RPL) dengan kemampuan dasar di bidang pemrograman, pengembangan web, dan fundamental pengembangan perangkat lunak.',
    isGraduated: true
  }
];

const GraduationIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const LocationIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const About = ({isDarkMode}) => {
  return (
    <motion.div 
      id="about" 
      className="w-full px-[12%] py-10 scroll-mt-20"
      initial={{ opacity: 0}}
      whileInView={{ opacity: 1}}
      transition={{ duration: 1}}
    >
      
      {/* Header About Me */}
      <motion.h4 
        initial={{ opacity: 0, y: -20}}
        whileInView={{ opacity: 1, y: 0}}
        transition={{ duration: 0.5, delay: 0.3}}
        className="text-center mb-2 text-lg font-ovo"
      >
        Pengenalan
      </motion.h4>
      
      <motion.h2
        initial={{ opacity: 0, y: -20}}
        whileInView={{ opacity: 1, y: 0}}
        transition={{ duration: 0.5, delay: 0.5}}
        className="text-center text-5xl font-ovo mb-20"
      >
        Tentang Saya
      </motion.h2>

      {/* About Me Section - Image and Text side by side */}
      <motion.div
        initial={{ opacity: 0}}
        whileInView={{ opacity: 1}}
        transition={{ duration: 0.8}}
        className="flex w-full flex-col lg:flex-row items-start lg:items-center gap-10 mb-10 relative"

      >
        {/* Left Side - Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9}}
          whileInView={{ opacity: 1, scale: 1}}
          transition={{ duration: 0.6}}
          className="w-full lg:w-[350px] flex-shrink-0"
        >
          <Image
            src={assets.user_image}
            alt="user"
            className="w-full rounded-3xl"
          />
        </motion.div>
        
        {/* Right Side - Text and Education Background */}
        <motion.div
          initial={{ opacity: 0}}
          whileInView={{ opacity: 1}}
          transition={{ duration: 0.6, delay: 0.8}}
          className="flex-1 w-full"  >
          {/* Description Text */}
          <p className="mb-10 font-ovo leading-relaxed text-base">
            Saya lulusan SMK Negeri 1 Majalengka dengan jurusan Rekayasa Perangkat
             Lunak Saya memiliki pengalaman magang sebagai Front-End Developer di PT Svara Inovasi Indonesia
              dengan keahlian dalam HTML, CSS, JavaScript, dan React. Terbiasa bekerja dalam tim, cepat belajar,
               dan siap berkontribusi dalam pengembangan aplikasi web yang responsif dan ramah pengguna.
          </p>

          {/* Education Background Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="w-full"
          >
            {/* Education Header */}
            <div className="mb-8">
              <h2 className="text-4xl font-ovo mb-3">
                <span className="">Latar Belakang</span>{' '}
                <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>Pendidikan</span>
              </h2>
            </div>

            {/* Education Cards */}
            <div className="space-y-5">
              {educationData.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.15 }}
                  whileHover={{ scale: 1.01 }}
                  className={`border rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-black hover:bg-lightHover
                     hover:-translate-y-1 duration-500 dark:hover:bg-[rgba(42,0,74,0.9)] dark:hover:shadow-white
                    ${isDarkMode ? 'bg-darkHover/30 border-white/20 hover:bg-darkHover/50' :
                       'bg-white/50 border-gray-200 hover:bg-white hover:shadow-md'} transition-all duration-300`}
                >
                  {/* Header Row */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="text-blue-500 mt-0.5">
                        <GraduationIcon />
                      </div>
                      <div>
                        <h3 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {edu.institution}
                        </h3>
                      </div>
                    </div>
                    
                    {/* Status Badge */}
                    <span
                      className={`
                        px-3 py-1 rounded-full text-xs font-medium flex-shrink-0
                        ${edu.isGraduated 
                          ? isDarkMode 
                            ? 'bg-gray-700 text-gray-200' 
                            : 'bg-gray-100 text-gray-800'
                          : 'bg-blue-500 text-white'
                        }
                      `}
                    >
                      {edu.status}
                    </span>
                  </div>

                  {/* Degree */}
                  <h4 className={`text-base mb-3 ml-9 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {edu.degree}
                  </h4>

                  {/* Info Row */}
                  <div className="flex flex-wrap items-center gap-4 mb-3 ml-9">
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarIcon />
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                        {edu.period}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <LocationIcon />
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className={`text-sm leading-relaxed ml-9 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {edu.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

    </motion.div>
  );
};

export default About;