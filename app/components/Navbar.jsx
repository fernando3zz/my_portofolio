"use client";

import { assets } from "@/assets/assets";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [isScroll, setIsScroll] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sideMenuRef = useRef(null);

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Background Gradient (Light Mode Only) */}
      <div className="fixed top-0 right-0 w-11/12 -z-10 -translate-y-[80%] dark:hidden">
        <Image
          src={assets.header_bg_color}
          alt="header background"
          className="w-full"
        />
      </div>

      {/* Overlay Backdrop */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={closeMenu}
        />
      )}

      {/* Navbar */}
      <nav
        className={`relative w-full fixed px-5 lg:px-7 xl:px-[8%] py-4 flex items-center justify-between z-50 transition-all duration-300
  ${
    isScroll
      ? "bg-white/80 backdrop-blur-lg shadow-sm dark:bg-dark-theme dark:shadow-white/10"
      : ""
  }`}
      >
        {/* Logo */}
        <a href="#top">
          <Image
            src={isDarkMode ? assets.logo_dark : assets.logo}
            alt="logo"
            className="mr-14 w-28 cursor-pointer"
          />
        </a>

        {/* Desktop Menu */}
        <ul
          className={`hidden md:flex items-center gap-6 lg:gap-7 rounded-full px-12 py-3 transition-all duration-300
    absolute left-1/2 -translate-x-1/2
    ${
      isScroll
        ? ""
        : "bg-white/50 backdrop-blur-sm shadow-sm dark:border dark:border-white/50 dark:bg-white/5"
    }
  `}
        >
          <li>
            <a href="#top" className="font-Ovo">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="font-Ovo">
              About me
            </a>
          </li>
          <li>
            <a href="#skills" className="font-Ovo">
              Skills
            </a>
          </li>
          <li>
            <a href="#work" className="font-Ovo">
              My Portfolio
            </a>
          </li>
          <li>
            <a href="#contact" className="font-Ovo">
              Contact me
            </a>
          </li>
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode((prev) => !prev)}
            aria-label="Toggle dark mode"
          >
            <Image
              src={isDarkMode ? assets.sun_icon : assets.moon_icon}
              alt="theme toggle"
              className="w-6"
            />
          </button>

          {/* Mobile Menu Button */}
          <button
            className="ml-3 block md:hidden"
            onClick={openMenu}
            aria-label="Open menu"
          >
            <Image
              src={isDarkMode ? assets.menu_white : assets.menu_black}
              alt="menu"
              className="w-6"
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <ul
        ref={sideMenuRef}
        className={`fixed top-0 bottom-0 z-[60] h-screen w-64 px-10 py-20 shadow-2xl transition-all duration-500 md:hidden
          ${isMenuOpen ? "right-0" : "-right-64"}
          ${isDarkMode ? "bg-[#2a004a] text-white" : "bg-white text-black"}
        `}
      >
        {/* Close Button */}
        <div
          className="absolute right-6 top-6 cursor-pointer"
          onClick={closeMenu}
        >
          <Image
            src={isDarkMode ? assets.close_white : assets.close_black}
            alt="close menu"
            className="w-5"
          />
        </div>

        <li>
          <a onClick={closeMenu} href="#top" className="font-Ovo">
            Home
          </a>
        </li>
        <li>
          <a onClick={closeMenu} href="#about" className="font-Ovo">
            About me
          </a>
        </li>
        <li>
          <a onClick={closeMenu} href="#skills" className="font-Ovo">
            Skills
          </a>
        </li>
        <li>
          <a onClick={closeMenu} href="#work" className="font-Ovo">
            My Portfolio
          </a>
        </li>
        <li>
          <a onClick={closeMenu} href="#contact" className="font-Ovo">
            Contact me
          </a>
        </li>
      </ul>
    </>
  );
};

export default Navbar;
