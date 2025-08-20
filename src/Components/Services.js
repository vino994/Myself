import React from 'react';
import './Styles/Service.css';
import { FaCode, FaShoppingCart, FaPaintBrush, FaCogs, FaDatabase, FaMobileAlt, FaUsers, FaProjectDiagram, FaRunning, FaUserFriends } from 'react-icons/fa';

const services = [
  { icon: <FaCode />, title: 'Web Development', desc: 'Custom websites using modern tools & frameworks to meet your business needs.' },
  { icon: <FaShoppingCart />, title: 'E-Commerce Development', desc: 'Online stores optimized for performance, security, and conversions.' },
  { icon: <FaPaintBrush />, title: 'Website Design', desc: 'Stunning designs that are responsive and user-focused.' },
  { icon: <FaCogs />, title: 'Custom Web Development', desc: 'Tailored apps that solve specific business problems efficiently.' },
  { icon: <FaDatabase />, title: 'Content Management Systems (CMS)', desc: 'User-friendly CMS solutions for easy content updates.' },
  { icon: <FaMobileAlt />, title: 'Web App Development', desc: 'Powerful web apps built for performance, UX, and scalability.', highlight: true },
];

const stats = [
  { icon: <FaUsers />, value: '17+', label: 'Clients' },
  { icon: <FaProjectDiagram />, value: '23+', label: 'Projects' },
  { icon: <FaRunning />, value: '1+', label: 'Running Projects' },
  { icon: <FaUserFriends />, value: '6+', label: 'Team Members' },
];

export default function Services() {
  return (
    <div className="services-section text-white py-5 px-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Services</h2>
        <button className="btn btn-outline-light">View All Services</button>
      </div>

      {/* Service Cards */}
      <div className="row g-4">
        {services.map((service, index) => (
          <div key={index} className="col-md-4">
            <div className={`service-card p-4 h-100 ${service.highlight ? 'highlight' : ''}`}>
              <div className="icon mb-3">{service.icon}</div>
              <h5 className="fw-bold">{service.title}</h5>
              <p>{service.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="row text-center mt-5">
        {stats.map((stat, index) => (
          <div key={index} className="col-6 col-md-3 mb-3">
            <div className="stat-icon mb-2">{stat.icon}</div>
            <h4 className="fw-bold mb-0">{stat.value}</h4>
            <small className="text-muted">{stat.label}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
