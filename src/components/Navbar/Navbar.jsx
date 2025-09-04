import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaSearch, FaChevronDown } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <header className={`${styles.siteHeader} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.navWrap}>
        <Link to="/" className={styles.brand}>
          <div className={styles.logoWrapper}>
            <div className={styles.logoShape}></div>
            <span className={styles.logoText}>Place<span className={styles.highlight}>People</span></span>
          </div>
        </Link>
        
        <div className={styles.navActions}>
          <button 
            className={styles.searchToggle}
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <FaSearch />
          </button>
          
          <button 
            className={styles.navToggle} 
            aria-label="Toggle menu" 
            onClick={() => setOpen(v => !v)}
          >
            <div className={`${styles.hamburger} ${open ? styles.active : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
        
        <div className={`${styles.searchContainer} ${searchOpen ? styles.open : ''}`}>
          <input type="text" placeholder="Search..." />
          <button><FaSearch /></button>
        </div>
        
        <nav className={`${styles.nav} ${open ? styles.open : ''}`}>
          <div className={styles.navLinks}>
            <NavLink 
              onClick={() => setOpen(false)} 
              to="/" 
              className={({ isActive }) => isActive ? styles.active : ''}
            >
              Home
            </NavLink>
            
            <div className={styles.dropdown}>
              <button 
                className={styles.dropdownToggle}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Services <FaChevronDown className={styles.dropdownIcon} />
              </button>
              <div className={`${styles.dropdownMenu} ${dropdownOpen ? styles.show : ''}`}>
                <NavLink to="/services/web-design">Web Design</NavLink>
                <NavLink to="/services/branding">Branding</NavLink>
                <NavLink to="/services/marketing">Marketing</NavLink>
                <NavLink to="/services/development">Development</NavLink>
              </div>
            </div>
            
            <NavLink 
              onClick={() => setOpen(false)} 
              to="/work" 
              className={({ isActive }) => isActive ? styles.active : ''}
            >
              Work
            </NavLink>
            <NavLink 
              onClick={() => setOpen(false)} 
              to="/about" 
              className={({ isActive }) => isActive ? styles.active : ''}
            >
              About
            </NavLink>
            <NavLink 
              onClick={() => setOpen(false)} 
              to="/careers" 
              className={({ isActive }) => isActive ? styles.active : ''}
            >
              Careers
            </NavLink>
          </div>
          
          <div className={styles.navCta}>
            <NavLink 
              onClick={() => setOpen(false)} 
              to="/contact" 
              className={`${styles.btn} ${styles.btnPrimary}`}
            >
              Get in Touch
            </NavLink>
          </div>
        </nav>
      </div>
      
      {open && <div className={styles.backdrop} onClick={() => setOpen(false)}></div>}
    </header>
  );
}
