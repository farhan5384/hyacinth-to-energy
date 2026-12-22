import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../styles/homepage.css";

import slide1 from "../images/slide_1.jpg";
import slide2 from "../images/slide_2.jpg";
import slide3 from "../images/slide_3.jpg";
import slide4 from "../images/slide_4.jpg";
import farhan from "../images/farhan.jpg";
import fahmida from "../images/fahmida.jpg";
import rafsan from "../images/rafsan.jpg";
import sejuti from "../images/sejuti.jpg";
import collection_from_fermer from "../images/collection_from_fermer.jpg";
import collection_from_fermer_2 from "../images/collection_from_fermer_2.jpg";
import collection_with_machine from "../images/collection_with_machine.jpg";
import eco_friendly_trasportation from "../images/eco_friendly_trasportation.jpg";
import hydrochar_image from "../images/hydrochar_image.png";
import after_colletction_smile from "../images/after_colletction_smile.jpg";
import eco_friendly_production from "../images/eco_friendly_production.jpg";
import ai_prediction from "../images/ai_prediction.jpg";

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);
  // Use imported images instead of relative paths
  const slides = [slide1, slide2, slide3, slide4];

  // Feature data
  const features = [
    {
      title: "Collection",
      icon: "🌿",
      description:
        "Locate hyacinth areas, track collectors, and estimate available biomass",
      link: "/collection",
    },
    {
      title: "Transportation",
      icon: "🚚",
      description:
        "Optimize routes and track vehicles with vehicle tracking",
    },
    {
      title: "Production",
      icon: "⚙️",
      description:
        "Monitor fuel production and estimate yields with process suggestions",
    },
    {
      title: "Analytics",
      icon: "📊",
      description:
        "Track carbon saved, hyacinth removed, and overall efficiency",
    },
  ];

  // Content sections with images and text
  const contentSections = [
    {
      image: collection_from_fermer,
      title: "Efficient Water Hyacinth Collection",
      description:
        "Our platform concept identifies collection areas and coordinates with local farmers to harvest water hyacinth efficiently. We ensure sustainable practices that benefit both the environment and the communities involved.",
      reverse: false,
    },
    {
      image: eco_friendly_trasportation,
      title: "Eco-Friendly Transportation",
      description:
        "We utilize low-emission vehicles and optimized routing to transport harvested biomass with minimal environmental impact. Our logistics system ensures timely delivery to processing facilities.",
      reverse: true,
    },
    {
      image: eco_friendly_production,
      title: "Sustainable Production Process",
      description:
        "Our advanced hydrothermal carbonization technology converts water hyacinth into high-quality hydrochar fuel without harmful emissions. The process is energy-efficient and environmentally responsible.",
      reverse: false,
    },
    {
      image: hydrochar_image,
      title: "High-Quality Hydrochar Output",
      description:
        "The resulting hydrochar is a clean-burning, energy-dense fuel that can replace traditional coal and charcoal. It's carbon-neutral and produces significantly fewer pollutants when burned.",
      reverse: true,
    },
    {
      image: ai_prediction,
      title: "Predictive Analytics (Planned)",
      description:
        "Our roadmap is to use data-driven models to predict biomass availability, plan collection routes and forecast production yields. This prototype shows how those tools would fit together.",
      reverse: false,
    },
    {
      image: after_colletction_smile,
      title: "Empowering Local Communities",
      description:
        "By creating economic opportunities for local farmers and improving environmental conditions, our initiative brings smiles to communities across Bangladesh's water-rich regions.",
      reverse: true,
    },
  ];

  // Team members
  const teamMembers = [
    {
      name: "Farhan",
      role: "AI & Machine Learning Specialist",
      image: farhan,
    },
    {
      name: "Fahmida",
      role: "Environmental Engineer",
      image: fahmida,
    },
    {
      name: "Rafsan",
      role: "Full Stack Developer",
      image: rafsan,
    },
    {
      name: "Sejuti",
      role: "Project Manager",
      image: sejuti,
    },
  ];
     // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu when a link is clicked
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  }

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


  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="homepage">
      {/* Navbar */}
    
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
              <a href="#production" className="nav-link" onClick={closeMobileMenu}>
                Production
              </a>
            </li>
            <li className="nav-item">
              <Link to="/Analytics" className="nav-link" onClick={closeMobileMenu}>
                Analytics
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/collection" className="nav-link" onClick={closeMobileMenu}>
                Marketplace
              </Link>
            </li>
            <li className="nav-item">
              {/* <button className="login-btn">Login</button> */}
               <Link to="/login" className="nav-link" onClick={closeMobileMenu}>
                Login
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      
      
      
      
      
      
      {/* Hero Section with Sliding Background */}
      <div className="hero-section">
        <div className="slideshow">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? "active" : ""}`}
              style={{ backgroundImage: `url(${slide})` }}
            ></div>
          ))}
        </div>

        <div className="hero-content">
          <h1>Transforming Water Hyacinth into Sustainable Energy</h1>
          <p>
            A platform concept for biomass collection, processing, and fuel
            production
          </p>
          <div className="hero-buttons">
            <Link to="/collection" className="cta-button">
              Explore Collection
            </Link>
            <Link to="/collection" className="cta-button secondary">
              Visit Marketplace
            </Link>
          </div>
        </div>
      </div>

      {/* Content Sections with Zigzag Layout */}
      <div className="content-sections">
        {contentSections.map((section, index) => (
          <section
            id={index === 2 ? "production" : undefined}
            key={index}
            className={`content-section ${section.reverse ? "reverse" : ""}`}
          >
            <div className="content-image">
              <img src={section.image} alt={section.title} />
            </div>
            <div className="content-text">
              <h2>{section.title}</h2>
              <p>{section.description}</p>
              {index === 0 && (
                <Link to="/collection" className="content-link">
                  Learn more about our collection process →
                </Link>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Features Section */}
      <div className="features-section">
        <div className="container">
          <h2>Our Integrated Solutions</h2>
          <p className="section-subtitle">
            End-to-end management of water hyacinth transformation into
            sustainable fuel
          </p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>
                  {feature.link ? (
                    <Link to={feature.link} className="feature-link">
                      {feature.title}
                    </Link>
                  ) : (
                    feature.title
                  )}
                </h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="team-section">
        <div className="container">
          <h2>Our Team</h2>
          <p className="section-subtitle">
            Passionate students from Bangladesh University of Engineering &
            Technology
          </p>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="contact-section">
        <div className="container">
          <div className="contact-content">
            <h2>Ready to Transform Water Hyacinth into Value?</h2>
            <p>Join our platform as a supplier or partner today</p>
            <div className="contact-buttons">
              <Link to="/collection" className="cta-button">
                Join Marketplace
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer with Creator Info */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>EcoChar</h3>
              <p>
                Transforming environmental challenges into sustainable energy
                solutions
              </p>
            </div>
            <div className="footer-section">
              <h4>Contact Us</h4>
              <p>Bangladesh University of Engineering & Technology</p>
              <p>Dhaka, Bangladesh</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <Link to="/collection">Collection</Link>
                </li>
                <li>
                  <Link to="/collection">Marketplace</Link>
                </li>
                <li>
                  <a href="#production">Production</a>
                </li>
                <li>
                  <Link to="/analytics">Analytics</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 EcoChar. All rights reserved.</p>
            <p>Created with ❤️ by Amazing Team from BUET</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
