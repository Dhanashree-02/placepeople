import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.siteHeader}>
      <div className={styles.navWrap}>
        <Link to="/" className={styles.brand}>
          {/* <img src="/images/logo.svg" alt="Logo" height="28" /> */}
          <span>PlacePeople</span>
        </Link>
        <button 
          className={styles.navToggle} 
          aria-label="Toggle menu" 
          onClick={() => setOpen(v => !v)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
        <nav className={`${styles.nav} ${open ? styles.open : ''}`}>
          <NavLink 
            onClick={() => setOpen(false)} 
            to="/" 
            className={({ isActive }) => isActive ? styles.active : ''}
          >
            Home
          </NavLink>
          <NavLink 
            onClick={() => setOpen(false)} 
            to="/services" 
            className={({ isActive }) => isActive ? styles.active : ''}
          >
            Services
          </NavLink>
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
          <NavLink 
            onClick={() => setOpen(false)} 
            to="/contact" 
            className={`${styles.btn} ${styles.btnPrimary}`}
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
