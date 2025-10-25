import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'In House Inventory',
      description: 'Inventory management system structured with device\'s proper information. Generates comprehensive reports and manages stock efficiently.',
      company: 'Pretty Group',
      period: 'Nov 2021 - Present',
      tags: ['Laravel', 'Vue.js', 'MySQL', 'REST API'],
      github: null,
      demo: null
    },
    {
      title: 'JSPharmacy',
      description: 'A comprehensive pharmacy website with modern UI/UX, product management, and order processing capabilities.',
      tags: ['JavaScript', 'HTML', 'CSS', 'Responsive Design'],
      github: 'https://github.com/mizaurrahman/JSPharmacy',
      demo: null
    },
    {
      title: 'React Portfolio',
      description: 'Modern and responsive portfolio website built with React, showcasing projects and skills with smooth animations.',
      tags: ['React', 'JavaScript', 'CSS3', 'Responsive'],
      github: 'https://github.com/mizaurrahman/react_portfolio',
      demo: null
    },
    {
      title: 'React E-Commerce',
      description: 'Full-featured e-commerce platform with product catalog, shopping cart, and checkout functionality.',
      tags: ['React', 'Redux', 'Node.js', 'MongoDB'],
      github: 'https://github.com/mizaurrahman/react_ecommerce',
      demo: null
    },
    {
      title: 'Guber',
      description: 'Web application project showcasing modern development practices and clean code architecture.',
      tags: ['JavaScript', 'Web Development'],
      github: 'https://github.com/mizaurrahman/guber',
      demo: null
    },
    {
      title: 'ERP System',
      description: 'Enterprise Resource Planning system for IT Conquest, managing business processes, inventory, and financials.',
      company: 'IT Conquest',
      tags: ['Laravel', 'Vue.js', 'MySQL', 'RESTful API'],
      github: null,
      demo: null
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Portfolio</span>
          <h2 className="section-title">My Projects</h2>
          <p className="section-description">
            Here are some of my recent projects that showcase my skills and experience
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <h3>{project.title}</h3>
                {project.company && (
                  <span className="project-company">{project.company}</span>
                )}
              </div>
              
              {project.period && (
                <p className="project-period">{project.period}</p>
              )}
              
              <p className="project-description">{project.description}</p>
              
              <div className="project-tags">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="tag">{tag}</span>
                ))}
              </div>

              <div className="project-links">
                {project.github && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FaGithub /> View Code
                  </a>
                )}
                {project.demo && (
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="github-cta">
          <p>Want to see more of my work?</p>
          <a 
            href="https://github.com/mizaurrahman" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <FaGithub /> Visit My GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

