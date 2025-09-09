import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.siteHeader} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.navWrap}>
        {/* Brand / Logo */}
        <Link to="/" className={styles.brand}>
          <div className={styles.logoWrapper}>
            <div className={styles.logoShape}></div>
            <span className={styles.logoText}>
              Place<span className={styles.highlight}>People</span>
            </span>
          </div>
        </Link>

        {/* Right side actions */}
        <div className={styles.navActions}>
          <button
            className={styles.searchToggle}
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Toggle search"
          >
            <FaSearch />
          </button>

          <button
            className={styles.navToggle}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <div className={`${styles.hamburger} ${open ? styles.active : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>

        {/* Search box */}
        <div className={`${styles.searchContainer} ${searchOpen ? styles.open : ''}`}>
          <input type="text" placeholder="Search..." />
          <button>
            <FaSearch />
          </button>
        </div>

        {/* Navigation */}
        <nav className={`${styles.nav} ${open ? styles.open : ''}`}>
          <div className={styles.navLinks}>
            <NavLink to="/" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? styles.active : '')}>
              Home
            </NavLink>
            <NavLink to="/services" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? styles.active : '')}>
              Services
            </NavLink>
            <NavLink to="/work" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? styles.active : '')}>
              Work
            </NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? styles.active : '')}>
              About
            </NavLink>
            <NavLink to="/careers" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? styles.active : '')}>
              Careers
            </NavLink>
          </div>

          <div className={styles.navCta}>
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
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
