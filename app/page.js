'use client';
import Navbar from './components/Navbar';
import Contact from './components/Contact';
import Headers from './components/Header';
import About from './components/About';
import Services from './components/Services';
import Works from './components/Work';

export default function Home() {
  return (
    <>
    <Navbar />
    <Headers />
    <About/>
    <Services />
    <Works />
    <Contact />
    </>
  );
}
