import React, { useRef } from 'react';
import './Styles/Footer.css';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import emailjs from 'emailjs-com';

export default function Footer() {
  const form = useRef();

const sendEmail = (e) => {
  e.preventDefault();

  emailjs.sendForm(
    'service_lilibt4',         // ✅ Use quotes
    'template_oz519ja',        // ✅ Use quotes
    form.current,
    '-ofppnO1dVjdcg5jI'        // ✅ Use quotes
  )
  .then(
    (result) => {
      alert('Message sent successfully!');
      form.current.reset();
    },
    (error) => {
      alert('Failed to send message. Please try again later.');
      console.error(error);
    }
  );
};


  return (
    <footer className="footer-section bg-dark text-white pt-5 pb-3 px-4">
      <div className="container">
        <div className="row gy-4">
          {/* Contact Info */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Contact Me</h5>
            <p><FaMapMarkerAlt className="me-2" />Aranthangi,Pudukkottai</p>
            <p><FaPhoneAlt className="me-2" /> +919380334317</p>
            <p><FaEnvelope className="me-2" /> vinodjayasudha@gmail.com</p>
          </div>

          {/* Contact Form */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Send a Message</h5>
            <form ref={form} onSubmit={sendEmail}>
              <input type="text" name="user_name" className="form-control mb-2" placeholder="Your Name" required />
              <input type="email" name="user_email" className="form-control mb-2" placeholder="Your Email" required />
              <textarea name="message" className="form-control mb-2" rows="3" placeholder="Your Message" required></textarea>
              <button type="submit" className="btn btn-warning w-100">Send</button>
            </form>
          </div>

          {/* Social Links */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Follow Me</h5>
            <p>Stay connected through social media:</p>
            <div className="social-icons">
              <a href="https://github.com/vino994" className="text-white me-3"><FaGithub size={24} /></a>
              <a href="https://www.linkedin.com/in/vinothkumar-sanjeevi/" className="text-white me-3"><FaLinkedin size={24} /></a>
              <a href="#" className="text-white"><FaTwitter size={24} /></a>
            </div>
          </div>
        </div>

        <hr className="text-secondary mt-4" />
        <p className="text-center small">&copy; {new Date().getFullYear()} Your Name. All rights reserved.</p>
      </div>
    </footer>
  );
}
