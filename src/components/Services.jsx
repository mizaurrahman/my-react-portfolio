import { FaCode, FaRobot, FaCloud, FaPaintBrush, FaMobile, FaLaptopCode } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'I craft scalable, high-performance web applications tailored to client needs—delivering clean design, secure architecture, and seamless user experiences across various platforms.'
    },
    {
      icon: <FaRobot />,
      title: 'AI/ML Automation',
      description: 'I develop and automate intelligent AI/ML pipelines using Python, AWS SageMaker, and event-driven serverless architectures to power real-time decision-making and intelligent workflows.'
    },
    {
      icon: <FaCloud />,
      title: 'Cloud Platform Solutions',
      description: 'I build scalable, cloud-native applications on AWS, Azure, and GCP using serverless, auto-scaling, and managed services for performance and efficiency.'
    },
    {
      icon: <FaPaintBrush />,
      title: 'Web Design',
      description: 'Crafting visually engaging, responsive, and user-friendly web designs that align with your brand and business goals — all at an affordable price.'
    },
    {
      icon: <FaLaptopCode />,
      title: 'UI/UX Design',
      description: 'I design clean, intuitive, and user-friendly interfaces by combining behavioral insights with modern design guidelines to deliver engaging user experiences.'
    },
    {
      icon: <FaMobile />,
      title: 'Mobile App Development',
      description: 'I create mobile apps that deliver a seamless experience across all devices and platforms, ensuring consistent branding and functionality everywhere.'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Services</span>
          <h2 className="section-title">What I Do?</h2>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

