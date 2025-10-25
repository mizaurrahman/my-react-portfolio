import { FaQuoteLeft } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Team Lead',
      position: 'IT Conquest',
      text: 'Mizanur is an excellent full-stack developer with strong expertise in React, Vue, and Laravel. He consistently delivers high-quality code and is always willing to help team members. His problem-solving skills and attention to detail make him a valuable asset to any project.',
      avatar: '👨‍💼'
    },
    {
      name: 'Project Manager',
      position: 'Pretty Group',
      text: 'Working with Mizanur was a great experience. He has a deep understanding of web application development and always brings creative solutions to the table. His ability to work with both frontend and backend technologies makes him very versatile.',
      avatar: '👨‍💻'
    },
    {
      name: 'Senior Developer',
      position: 'EastNetic',
      text: 'Mizanur demonstrated excellent technical skills during his time with us. His work on web scraping and frontend design was outstanding. He is a quick learner and adapts well to new technologies and challenges.',
      avatar: '👩‍💼'
    }
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Testimonial</span>
          <h2 className="section-title">Recommendation</h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="quote-icon">
                <FaQuoteLeft />
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

