import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Header = () => {
  return (
    <div className='w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col justify-center items-center gap-4 '>
      <motion.div
        initial={{ scale: 0}}
        whileInView={{ scale: 1}}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100}}>
        <Image  src={assets.profile_img} alt='' className='rounded-full w-32 '/>
      </motion.div>
       <motion.h3
        initial={{ y: -20, opacity: 0}}
        whileInView={{ y: 0, opacity: 1}}
        transition={{ duration: 0.6, delay: 0.3}} 
        className='flex  items-end gap-2  text-xl md:2xl mb-3 font-Ovo'>Hi ! I'm Fernando 
            <Image  src={assets.hand_icon} alt='' className='w-6 '/>
            </motion.h3>
            <motion.h1
            initial={{ opacity: 0}}
            whileInView={{ opacity: 1}}
            transition={{ duration: 0.6, delay: 0.7 }} 
            className='text-3xl sm:text-6xl lg:text-[66px] font-Ovo'>
                Front End Developer</motion.h1>
                <motion.p
                initial={{ opacity: 0}}
                whileInView={{ opacity: 1}}
                transition={{ duration: 0.6, delay: 0.7 }}
                className='max-w-2xl mx-auto font-Ovo'>
                    I'm a frontend developer (React.js & Node.js) with a passion for crafting digital experiences that are fast, accessible, and visually appealing.
                     </motion.p>
                     <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
                        
                        <motion.a  href="#contact"
                        initial={{ y: 30, scale: 0, opacity: 0}}
                        whileInView={{ y: 0, opacity: 1, scale: 1}}
                        transition={{ duration: 0.6, delay: 1 }}
                         className='px-10 py-3 border border-white rounded-full hover:-translate-y-1 cursor-pointer
                          bg-black/80 text-white flex items-center gap-2 dark:bg-transparent mx-auto hover:bg-black duration-500  dark:border-[0.5px] dark:hover:bg-[rgba(42,0,74,0.9)]'> 
                            Contact Me
                             <Image  src={assets.right_arrow_white} alt='' className='w-4 '/>
                             </motion.a>
                         
                         <motion.a 
                         initial={{ y: 30, scale: 0, opacity: 0}}
                         whileInView={{ y: 0, opacity: 1, scale: 1}}
                         transition={{ duration: 0.6, delay: 1.2 }}
                         href="/CV-Fernando.pdf" download target="_blank" rel="noopener noreferrer"
                         className='px-10 py-3 border rounded-full border-gray-500 flex 
                         items-center gap-2 bg-white dark:text-black shadow-sm cursor-pointer 
                     hover:bg-lightHover hover:-translate-y-1 duration-500 dark:hover:bg-lightHover
                     '> 
                            my resume
                             <Image  src={assets.download_icon} alt='' className='w-4 '/>
                        
                        </motion.a>
                     </div>
                     
    </div>
  )
}

export default Header
