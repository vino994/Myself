import React from 'react';
import './Styles/Projects.css';
import { FaPlay } from 'react-icons/fa';
import img1 from '../Assets/3.jpg';
import img2 from '../Assets/2.jpg';
import img3 from '../Assets/4.jpg';
import img4 from '../Assets/5.jpg';
import img5 from '../Assets/6.jpg';
import img6 from '../Assets/3.jpg';

// Sample project data
const projects = [
  { title: 'E-commerce website', image:img1},
  { title: 'Blog site with CMS', image: img2 },
  { title: 'Landing Page Design', image: img3 },
  { title: 'Portfolio Website', image:img4 },
  { title: 'Business Website', image:img4 },
  { title: 'Search Platform UI', image:img6 },
];

export default function Projects() {
  return (
    <div className="projects-section text-white py-5 px-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Our Projects</h2>
        <button className="btn btn-outline-light">View All Projects</button>
      </div>

      <div className="row g-4">
        {projects.map((project, index) => (
          <div key={index} className="col-sm-6 col-md-4">
            <div className="project-card position-relative">
              <img src={project.image} alt={project.title} className="img-fluid rounded" />
              <div className="overlay d-flex justify-content-center align-items-center">
                <FaPlay className="play-icon" />
              </div>
              <p className="mt-2 text-center">{project.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
