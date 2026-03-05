import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './Footer'
import Logo from '../images/logo.png';
import ImgHome from '../images/ImgHome.jpg';
import '../Style/Contact1.css';

const ContactSection = () => {



      const ScrollToTop = () => {
        const { pathname } = useLocation();
    
        useEffect(() => {
          window.scrollTo(0, 0);
        }, [pathname]);
    
        return null;
      };
    



  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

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

  const navigate = useNavigate();

  const JoinNow = () => {
    navigate('/Login');
  };


  return (
    <div>
      <div className="contact-section py-5" style={{ backgroundColor: '#f2f5f7' }}>
        <div className="container">
          {/* Navbar */}
          <nav className="navbar navbar-expand-lg navbar-light py-1 px-4 fixed-top" style={{ height: "80px", backgroundColor: '#E7EEF5' }}>
            <div className="container">
            <Link to="/" className="navbar-brand">
            <div className="">
              <img
                src={Logo}
                alt="Logo"
                className=" logo"
                style={{
                  position: 'relative',
                  top: '30px',
                  width: '300px',
                  height: '90px',
                  objectFit: 'cover',
                  transition: 'transform 0.3s ease-in-out'
                }}
              />
            </div>
          </Link>

              <div className="d-flex align-items-center">
                <div className="d-none d-md-block">
                  <ul className="navbar-nav flex-row">
                    <li className="nav-item px-2"><Link to="/" className="nav-link">Home</Link></li>
                    <li className="nav-item px-2"><Link to="/About1" className="nav-link">About</Link></li>
                    <li className="nav-item px-2"><Link to="/Course1" className="nav-link">Course</Link></li>
                    <li className="nav-item px-2"><Link to="/Contact1" className="nav-link">Contact</Link></li>
                  </ul>
                </div>
                <button onClick={JoinNow} className="btn btn-teal ms-3 px-3" style={{ backgroundColor: '#7AB2B2', color: '#E7EEF5', fontSize: '14px', padding: '4px 12px' }}>
                  Join Now <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>
          </nav>

{/* Header Start */}
          <div
  className="container-fluid py-5 mb-5 page-header position-relative"
  style={{
    backgroundImage: `url(${ImgHome})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
>
  {/* Overlay semi-transparent */}
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(4, 3, 3, 0.4)', // noir à 40% d’opacité
      zIndex: 1,
    }}
  ></div>

  {/* Contenu au-dessus de l'overlay */}
  <div className="container py-5 position-relative" style={{ zIndex: 2 }}>
    <div className="row justify-content-center">
      <div className="col-lg-10 text-center">
        <h1 className="display-3 text-white animated slideInDown">Contact</h1>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb justify-content-center">
            <li className="breadcrumb-item">
              <Link className="text-white" to="/">Home</Link>
            </li>
            <li className="breadcrumb-item text-white active" aria-current="page">Contact</li>
          </ol>
        </nav>
      </div>
    </div>
  </div>
</div>

{/* Header End */}

          {/* Contact Header */}
          <div className="text-center mb-5">
            <h2 className="text-teal mb-4">
              <span>―</span> Contact <span>―</span>
            </h2>
          </div>

          <div className="row">
            {/* Contact Form */}
            <div className="col-lg-8">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      style={{ backgroundColor: '#fff', border: 'none', padding: '12px 15px' }}
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      style={{ backgroundColor: '#fff', border: 'none', padding: '12px 15px' }}
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      style={{ backgroundColor: '#fff', border: 'none', padding: '12px 15px' }}
                    />
                  </div>
                  <div className="col-12">
                    <textarea
                      className="form-control"
                      name="message"
                      placeholder="Message"
                      rows="8"
                      value={formData.message}
                      onChange={handleChange}
                      style={{ backgroundColor: '#fff',minHeight: '160px', border: 'none', padding: '12px 15px' }}
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-teal text-white w-100"
                      style={{ backgroundColor: '#4db6ac', border: 'none', padding: '12px', borderRadius: '5px' }}
                    >
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="col-lg-4">
              <div className="contact-info-section ps-lg-4">
                <h3 className="mb-4">Contact Info</h3>
                <p className="text-muted mb-4">
                  Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea sanctus eirmod elitr.
                </p>

                {contactInfo.map((info, index) => (
                  <div className="contact-item d-flex align-items-center mb-4" key={index}>
                    <div className="icon-box me-3" style={{ width: '45px', height: '45px', backgroundColor: '#4db6ac', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '5px' }}>
                      <i className={`bi ${info.icon} text-white`}></i>
                    </div>
                    <div>
                      <h6 className="mb-1 text-teal" style={{ color: '#4db6ac' }}>{info.title}</h6>
                      <p className="mb-0">{info.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Join Community Section */}
          <div className="text-center mt-5 pt-5">
            <h2 className="mb-4">Join Our Community Now!</h2>
            <p className="text-muted mb-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec malesuada lorem maximus mauris scelerisque, at rutrum nulla dictum. Ut ac ligula sapien. Suspendisse cursus faucibus finibus.
            </p>
            <button onClick={JoinNow}
              className="btn btn-teal text-white px-4 py-2"
              style={{ backgroundColor: '#4db6ac', border: 'none', borderRadius: '5px' }}
            >
              Join Now
            </button>
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
      <div className="min-h-screen">
        <ScrollToTop />
        {/* Le reste de votre code... */}
      </div>
    </div>
  );
};

export default ContactSection;