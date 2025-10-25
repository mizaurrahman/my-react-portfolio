import { FaAward, FaBriefcase, FaProjectDiagram, FaTrophy } from 'react-icons/fa';
import './About.css';

const About = () => {
  const stats = [
    { icon: <FaBriefcase />, value: '4+', label: 'Years Experience' },
    { icon: <FaProjectDiagram />, value: '50+', label: 'Projects Done' },
    { icon: <FaAward />, value: '15+', label: 'Happy Clients' },
    { icon: <FaTrophy />, value: '3', label: 'Companies' }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">About Me</span>
          <h2 className="section-title">Know Me More</h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>I'm <span className="highlight">Md. Mizanur Rahman</span>, a Full Stack Software Engineer.</h3>
            <p>
              Experienced Software Engineer with a demonstrated history of working in the software industry. 
              Skilled in Laravel, Vue, React, Next, Node, Rest & Restful API. Strong engineering professional 
              with a BSc. in Computer Science & Engineering focused in Computer Science from United International University.
            </p>
            <p>
              I specialize in building modern web applications using cutting-edge technologies. My expertise 
              includes frontend development with React, Vue, and Next.js, backend development with Laravel 
              and Node.js, and creating robust RESTful APIs. I have a strong foundation in database design, 
              API integration, and delivering scalable solutions.
            </p>
            <p>
              I'm passionate about writing clean, maintainable code and following best practices in software 
              development. I enjoy working in collaborative environments and contributing to innovative projects 
              that solve real-world problems.
            </p>

            <div className="about-info">
              <div className="info-item">
                <strong>Name:</strong>
                <span>Md. Mizanur Rahman</span>
              </div>
              <div className="info-item">
                <strong>Email:</strong>
                <span>mizanurrahman.reyad@gmail.com</span>
              </div>
              <div className="info-item">
                <strong>Phone:</strong>
                <span>+880 1715 650787</span>
              </div>
              <div className="info-item">
                <strong>From:</strong>
                <span>Dhaka, Bangladesh</span>
              </div>
              <div className="info-item">
                <strong>GitHub:</strong>
                <span>github.com/mizaurrahman</span>
              </div>
            </div>

            <a href="#" className="btn btn-primary">Download Resume</a>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

