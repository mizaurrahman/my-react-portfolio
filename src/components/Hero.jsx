import { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { FaLinkedin, FaGithub, FaTwitter, FaEnvelope } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = [
    "Full-Stack Developer",
    "React Developer",
    "Vue Developer",
    "Laravel Developer"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-profile">
            <div className="profile-image-container">
              <img 
                src="/profile.jpg" 
                alt="Md. Mizanur Rahman" 
                className="profile-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>
          <div className="hero-text">
            <span className="greeting">Welcome</span>
            <h1 className="hero-title">
              I'm <span className="highlight">Md. Mizanur Rahman</span>
            </h1>
            <div className="role-container">
              <h2 className="role-text">
                I'm a <span className="role-highlight">{roles[currentRole]}</span>
              </h2>
            </div>
            <p className="hero-description">
              based in Dhaka, Bangladesh.
            </p>
            
            <div className="hero-buttons">
              <Link
                to="contact"
                smooth={true}
                duration={500}
                className="btn btn-primary"
              >
                Hire Me
              </Link>
              <a href="#resume" className="btn btn-secondary">
                View Resume
              </a>
            </div>

            <div className="social-links">
              <a href="https://www.linkedin.com/in/md-mizanur-rahman-26496b205" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
              <a href="https://github.com/mizaurrahman" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
              <a href="mailto:mizanurrahman.reyad@gmail.com">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
};

export default Hero;

