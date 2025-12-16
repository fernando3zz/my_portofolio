'use client';
import Navbar from './components/Navbar';
import Contact from './components/Contact';
import Headers from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Works from './components/Work';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import { useEffect, useState } from 'react';

export default function Home() {

  const [isDarkMode, setIsDarkMode] = useState(false);
  
useEffect(() => {
  const theme = localStorage.getItem('theme');
  setIsDarkMode(theme === 'dark');
}, []);

  useEffect(() => {
    if(isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    }else{
      document.documentElement.classList.remove('dark');
      localStorage.theme = '';
    }
    }, [isDarkMode]);


  return (
    <>
  {/* Loading Screen */}
      <LoadingScreen isDarkMode={isDarkMode} />

    <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
    <Headers isDarkMode={isDarkMode} />
    <About isDarkMode={isDarkMode} />
    <Skills isDarkMode={isDarkMode} />
    <Works isDarkMode={isDarkMode} />
    <Contact isDarkMode={isDarkMode} />
    <Footer isDarkMode={isDarkMode} />
    </>
  );
}
