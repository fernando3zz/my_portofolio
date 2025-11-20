import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
import { is } from './../../.next/static/chunks/ca775_next_dist_shared_lib_2ed8f620._';

const Footer = ({isDarkMode}) => {
  return (
    <div className='mt-20'>
      <div className='text-center'>
        <Image src={isDarkMode ? assets.logo_dark : assets.logo} alt='' className='w-36 mx-auto mb-2'/>
        <div className='w-max flex items-center gap-2 mx-auto'>
            <Image src={isDarkMode ? assets.mail_icon_dark : assets.mail_icon} alt='' className='w-6'/>
            fernandoaja091@gmail.com
        </div>
      </div>

      <div className='text-center sm:flex items-center justify-between border-t
       border-gray-400 mx-[10%] mt-12 py-6'>
        <p>©️2025 Fernando A.S. All rights reserved.</p>
        <ul className='flex items-center gap-10 justify-center mt-4 sm:mt-0'>
            <li><a href="https://github.com/fernando3zz">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/fernando-as12/">LinkedIn</a></li>
            <li><a href="https://www.instagram.com/fadriyans_/">Instagram</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Footer
