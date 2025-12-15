import { serviceData, assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from 'motion/react'
import Typewriter from "typewriter-effect";

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0}}
      whileInView={{ opacity: 1}}
      transition={{ duration: 1}}
    id='services' className="w-full px-[12%] py-10 scroll-mt-20">
      <motion.h2
      initial={{ y: -20, opacity: 0}}
      whileInView={{ y: 0, opacity: 1}}
      transition={{ duration: 0.5, delay: 0.5 }} 
      className="text-center text-5xl font-Ovo">Keahlian</motion.h2>

      <motion.div
      initial={{opacity: 0}}
      whileInView={{opacity: 1}}
      transition={{ duration: 0.5, delay: 0.7 }} 
      className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        <Typewriter 
                  options={{
                 strings: [" Ini adalah teknologi yang telah saya gunakan." ],
                 autoStart: true,
                loop: true,
                 }}
                />
            </motion.div>

    <motion.div
    initial={{opacity: 0}}
    whileInView={{opacity: 1}}
    transition={{ duration: 0.6, delay: 0.9 }} 
    className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 my-10">
                {serviceData.map(({icon, title}, index)=>(
                    <motion.div
                     whileHover={{ scale: 1.05 }}
                     key={index} 
                     className='border border-gray-400 rounded-lg items-center flex flex-col text-center
                     px-8 py-6 hover:shadow-black cursor-pointer 
                     hover:bg-lightHover hover:-translate-y-1 duration-500 dark:hover:bg-[rgba(42,0,74,0.9)]
                     dark:hover:shadow-white'>
                        <Image src={icon} alt='' className='w-25 mx-auto  '/>
                        <h3 className='text-lg my-4  text-gray-700 dark:text-white'>{title}</h3>
                    
                    </motion.div>
                ))}
            </motion.div>

    </motion.div>
  )
}

export default Skills
