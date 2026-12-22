import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu when a link is clicked
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobileView(mobile);
      
      // Close menu when switching to desktop view
      if (!mobile && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  // Prevent body scrolling when menu is open
  useEffect(() => {
    if (isMobileMenuOpen && isMobileView) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen, isMobileView]);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" className="nav-logo-link" onClick={closeMobileMenu}>
            <h2>EcoChar</h2>
          </Link>
        </div>
        
        {/* Hamburger menu button for mobile */}
        <div className="menu-toggle" onClick={toggleMobileMenu}>
          <span className={`bar ${isMobileMenuOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isMobileMenuOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isMobileMenuOpen ? 'active' : ''}`}></span>
        </div>
        
        <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/collection" className="nav-link" onClick={closeMobileMenu}>
              Collection
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/transportation" className="nav-link" onClick={closeMobileMenu}>
              Transportation
            </Link>
          </li>
          <li className="nav-item">
            <a href="/#production" className="nav-link" onClick={closeMobileMenu}>
              Production
            </a>
          </li>
          <li className="nav-item">
            <Link to="/analytics" className="nav-link" onClick={closeMobileMenu}>
              Analytics
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/collection" className="nav-link" onClick={closeMobileMenu}>
              Marketplace
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/login" className="nav-link" onClick={closeMobileMenu}>
              Login
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;