import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`header-container ${isMenuOpen ? 'menu-active' : ''}`}>
      {/* <a href="#home" className="logo-io" aria-label="Aniket Mahajan Portfolio Home">AM</a> */}

      <nav className={`navbar-io ${isMenuOpen ? 'nav-active' : ''}`} aria-label="Main Navigation">
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#websites" onClick={closeMenu}>Websites</a>
        <a href="#experience" onClick={closeMenu}>Experience</a>
        <a href="#hobbies" onClick={closeMenu}>Hobbies</a>
      </nav>

      <div className="header-actions">
        <a href="#contact" className="register-btn header-cta" aria-label="Jump to contact section">
          Let's Talk
        </a>

        <button 
          className="mobile-toggle" 
          onClick={toggleMenu} 
          aria-label="Toggle Navigation Menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

export default Header;
