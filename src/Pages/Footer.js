import React from 'react';
import { Link} from 'react-router-dom';
import Logo from '../images/logo.png';
import '../Style/Footer.css';

const FooterSection = () => {
  const quickLinks = [
    { title: 'About Us', link: '#' },
    { title: 'Contact', link: '#' },
    { title: 'Privacy Policy', link: '#' },
    { title: 'Services', link: '#' },
    { title: 'Blog', link: '#' },
    { title: 'FAQ', link: '#' }
  ];

  const courses = [
    { title: 'Web Development', link: '#' },
    { title: 'Data Science', link: '#' },
    { title: 'Graphic Design', link: '#' },
    { title: 'Digital Marketing', link: '#' },
    { title: 'Mobile App Development', link: '#' }
  ];

  const contactInfo = [
    {
      icon: 'bi-geo-alt-fill',
      title: 'Adresse',
      content: 'Taza city'
    },
    {
      icon: 'bi-telephone-fill',
      title: 'Phone',
      content: '+212 678912345'
    },
    {
      icon: 'bi-envelope-fill',
      title: 'Email',
      content: 'info@example.com'
    }
  ];

  return (
    <footer style={{ backgroundColor: '#', color: '#fff', padding: '60px 0' }}>
      <div className="container">
        <div className="row">
          {/* Company Info */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="footer-logo d-flex align-items-center mb-4">
            <Link to="/" className="navbar-brand">
            <div className="">
              <img src={Logo} alt="Logo" className=" logo"
                style={{
                  position: 'relative',
                  width: '300px',
                  height: '90px',
                  objectFit: 'cover',
                  transition: 'transform 0.3s ease-in-out'
                }}
              />
            </div>
          </Link>
            </div>
            <p style={{ fontSize: '14px', lineHeight: '1.7', color: 'rgba(0, 0, 0, 0.8)' }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias libero maxime aliquam autem, quasi veniam incidunt.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h4 className="mb-4" style={{ fontSize: '20px', fontWeight: '600' }}>Quick Link</h4>
            <ul className="list-unstyled">
              {quickLinks.map((link, index) => (
                <li key={index} className="mb-2">
                  <a href={link.link} className="text-dark text-decoration-none" style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Courses */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h4 className="mb-4" style={{ fontSize: '20px', fontWeight: '600' }}>Our Courses</h4>
            <ul className="list-unstyled">
              {courses.map((course, index) => (
                <li key={index} className="mb-2">
                  <a href={course.link} className="text-dark text-decoration-none" style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                    {course.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h4 className="mb-4" style={{ fontSize: '20px', fontWeight: '600' }}>Contact</h4>
            {contactInfo.map((info, index) => (
              <div className="contact-item d-flex align-items-center mb-3" key={index}>
                <div className="icon-box me-3" style={{ width: '35px', height: '35px', backgroundColor: '#4D869C', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '5px' }}>
                  <i className={`bi ${info.icon} text-white`}></i>
                </div>
                <div>
                  <h6 className="mb-0" style={{ fontSize: '14px', fontWeight: '600' }}>{info.title}</h6>
                  <p className="mb-0" style={{ fontSize: '14px', color: 'rgba(0, 0, 0, 0.8)' }}>{info.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;