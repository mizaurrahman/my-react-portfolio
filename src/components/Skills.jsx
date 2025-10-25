import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend Development',
      skills: 'React, Vue.js, Next.js, JavaScript, TypeScript, HTML5, CSS3, SASS, Tailwind CSS, Bootstrap'
    },
    {
      category: 'Backend Development',
      skills: 'Laravel, Node.js, Express.js, PHP, RESTful API, API Integration'
    },
    {
      category: 'Database',
      skills: 'MySQL, PostgreSQL, MongoDB, Redis, Database Design, Query Optimization'
    },
    {
      category: 'Tools & Technologies',
      skills: 'Git, GitHub, VS Code, Postman, npm, Composer, Webpack, Vite'
    },
    {
      category: 'State Management',
      skills: 'Redux, Vuex, Context API, Pinia'
    },
    {
      category: 'UI/UX',
      skills: 'Responsive Design, Material Design, Component Libraries, Figma'
    },
    {
      category: 'Other Skills',
      skills: 'Web Scraping, REST API, Agile Methodology, Problem Solving, Team Collaboration'
    },
    {
      category: 'Version Control',
      skills: 'Git, GitHub, GitLab, Bitbucket, Source Control Management'
    }
  ];

  const strengthBars = [
    { skill: 'React & Vue.js', percentage: 90 },
    { skill: 'Laravel & PHP', percentage: 85 },
    { skill: 'JavaScript/TypeScript', percentage: 88 },
    { skill: 'RESTful API Development', percentage: 85 },
    { skill: 'Database Design', percentage: 80 }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Competence</span>
          <h2 className="section-title">My Skills</h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((item, index) => (
            <div key={index} className="skill-category">
              <h3>{item.category}</h3>
              <p>{item.skills}</p>
            </div>
          ))}
        </div>

        <div className="strength-section">
          <div className="section-header">
            <span className="section-subtitle">Strength</span>
            <h2 className="section-title">My Strength</h2>
          </div>

          <div className="strength-bars">
            {strengthBars.map((item, index) => (
              <div key={index} className="strength-item">
                <div className="strength-header">
                  <span className="strength-name">{item.skill}</span>
                  <span className="strength-percentage">{item.percentage}%</span>
                </div>
                <div className="strength-bar">
                  <div 
                    className="strength-fill" 
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

