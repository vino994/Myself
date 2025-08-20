import React from 'react';
import './Styles/Hero.css';
import { FaTwitter, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import img6 from '../Assets/mine.png';  // Replace with your image path

export default function Hero() {
  return (
    <div className="hero-container bg-dark text-white min-vh-100 d-flex flex-column">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <a className="navbar-brand fw-bold" href="#">Persona</a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Services</a></li>
            <li className="nav-item"><a className="nav-link" href="#">About</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
          </ul>
        </div>
        <button className="btn btn-warning ms-3">Hire Me</button>
      </nav>

      {/* Hero Section */}
      <div className="container flex-grow-1 d-flex align-items-center">
        <div className="row w-100">
          <div className="col-md-6 d-flex flex-column justify-content-center">
            <p className="text-warning mb-1">HELLO MY NAME IS</p>
            <h1 className="display-3 fw-bold">VinothKumar<br />Sanjeev</h1>
            <p className="lead">I'm a Web Designer and Developer</p>
            <div className="social-icons mt-3">
              <a href="#" className="text-white me-3"><FaTwitter size={24} /></a>
              <a href="#" className="text-white me-3"><FaGithub size={24} /></a>
              <a href="#" className="text-white me-3"><FaLinkedin size={24} /></a>
              <a href="#" className="text-white"><FaEnvelope size={24} /></a>
            </div>
          </div>
          <div className="col-md-6 text-center">
            <img
              src={img6}
              alt="profile"
              className="img-fluid hero-img mt-4"
              style={{ maxWidth: '450px' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
