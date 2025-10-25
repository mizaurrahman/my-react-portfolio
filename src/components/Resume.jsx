import { FaBriefcase, FaGraduationCap, FaCertificate } from 'react-icons/fa';
import './Resume.css';

const Resume = () => {
  const experiences = [
    {
      period: 'Feb 2022 - Present',
      title: 'Software Engineer',
      company: 'IT Conquest',
      location: 'Gulshan, Dhaka, Bangladesh',
      description: 'Full-time • 3 yrs 9 mos - Development team member working on ERP systems, web applications, and enterprise solutions using React, Vue, Laravel, and Node.js.'
    },
    {
      period: 'Jun 2021 - Jan 2022',
      title: 'Software Developer',
      company: 'Pretty Group',
      location: 'Gulshan, Dhaka, Bangladesh',
      description: 'Full-time • 8 mos - Discussing project aims with the development team. Designing and building web applications using Laravel and modern JavaScript frameworks.'
    },
    {
      period: 'May 2020 - Jun 2021',
      title: 'Software Developer',
      company: 'EastNetic',
      location: 'Lithuania',
      description: 'Part-time • 1 yr 2 mos - Web Scraping and Frontend Design using modern web technologies.'
    },
    {
      period: 'Aug 2019 - Mar 2020',
      title: 'Web Designer',
      company: 'Freelancer',
      location: 'Remote',
      description: 'Part-time • 8 mos - Web Designer Contractual & Online Marketplace, creating responsive and modern web designs.'
    }
  ];

  const education = [
    {
      period: '2015 - 2019',
      degree: 'BSc. in Computer Science & Engineering',
      institution: 'United International University',
      description: 'Bachelor of Science in Computer Science & Engineering with focus on Computer Science. Built strong foundation in software development, algorithms, and system design.'
    }
  ];

  const certifications = [
    { name: 'Full-Stack Web Development with React', issuer: 'Coursera', date: '2021' },
    { name: 'Advanced Laravel Development', issuer: 'Udemy', date: '2020' },
    { name: 'Vue.js - The Complete Guide', issuer: 'Udemy', date: '2021' },
    { name: 'Node.js API Development', issuer: 'Udemy', date: '2020' }
  ];

  return (
    <section id="resume" className="resume">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Summary</span>
          <h2 className="section-title">Resume</h2>
        </div>

        <div className="resume-grid">
          <div className="resume-column">
            <div className="resume-section-header">
              <FaBriefcase />
              <h3>My Experience</h3>
            </div>
            {experiences.map((exp, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-date">{exp.period}</div>
                <div className="timeline-content">
                  <h4>{exp.title}</h4>
                  <p className="company">{exp.company}</p>
                  {exp.location && <p className="location">{exp.location}</p>}
                  <p className="description">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="resume-column">
            <div className="resume-section-header">
              <FaGraduationCap />
              <h3>My Education</h3>
            </div>
            {education.map((edu, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-date">{edu.period}</div>
                <div className="timeline-content">
                  <h4>{edu.degree}</h4>
                  <p className="company">{edu.institution}</p>
                  <p className="description">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="certifications">
          <div className="resume-section-header">
            <FaCertificate />
            <h3>My Certifications</h3>
          </div>
          <div className="cert-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="cert-card">
                <div className="cert-icon">
                  <FaCertificate />
                </div>
                <div className="cert-info">
                  <h4>{cert.name}</h4>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-date">{cert.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;

