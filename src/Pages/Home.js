import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Style/Home.css';
import ImgHome from '../images/ImgHome.jpg';
import ImageHome2 from '../images/imageHome2.jpg';
import ImageHome3 from '../images/imageHome3.jpg';
import Logo from '../images/logo.png';
import ImgAbout from '../images/about.jpg';
//import ImgAbout from '../images/about.jpg';

const HomePage = () => {


  //animation image home


  const images = [ImgHome, ImageHome2, ImageHome3];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-change every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, [images.length]); // Add images.length to the dependency array

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };








  // State pour le carrousel
  //const [currentIndex, setCurrentIndex] = useState(0);

  // State pour la recherche de cours
  const [activeSlide, setActiveSlide] = useState(0);

  //const nextSlide = () => {setCurrentIndex((prev) => (prev + 1) % 2);};

  //const prevSlide = () => {setCurrentIndex((prev) => (prev - 1 + 2) % 2);};

  // Données pour les features
  const features = [
    {
      icon: "bi-mortarboard-fill",
      title: "Education",
      description: "Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no."
    },
    {
      icon: "bi-book",
      title: "Library",
      description: "Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no."
    },
    {
      icon: "bi-bullseye",
      title: "Purpose",
      description: "Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no."
    },
    {
      icon: "bi-envelope",
      title: "Contact Us",
      description: "Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no."
    }
  ];

  // Données pour les cours
  const courses = [
    {
      title: 'Développement Digital',
      image: '/api/placeholder/400/250',
      rating: 5,
      buttons: ['Read More', 'Download']
    },
    {
      title: 'Développement Digital',
      image: '/api/placeholder/400/250',
      rating: 5,
      buttons: ['Read More', 'Download']
    },
    {
      title: 'Développement Digital',
      image: '/api/placeholder/400/250',
      rating: 5,
      buttons: ['Read More', 'Download']
    }
  ];
  // Donnees poue le contact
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





  // Données pour le footer
  const quickLinks = [
    { title: 'About Us', link: '#' },
    { title: 'Contact', link: '#' },
    { title: 'Privacy Policy', link: '#' },
    { title: 'Services', link: '#' },
    { title: 'Blog', link: '#' },
    { title: 'FAQ', link: '#' }
  ];

  const coursesFooter = [
    { title: 'Web Development', link: '#' },
    { title: 'Data Science', link: '#' },
    { title: 'Graphic Design', link: '#' },
    { title: 'Digital Marketing', link: '#' },
    { title: 'Mobile App Development', link: '#' }
  ];


  const Star = ({ filled }) => (
    <span style={{ color: filled ? '#333' : '#ccc', marginRight: '2px' }}>★</span>
  );


  const navigate = useNavigate();

  const JoinNow = () => {
    navigate('/Login');
  };

  return (
    <div className="min-h-screen">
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


      <div className="hero-section position-relative" style={{ height: '100vh', paddingTop: '80px' }}>
        {/* Background Image with Overlay */}
        <div className="position-absolute top-0 start-0 w-100 h-100">
          <div
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{
              backgroundImage: `url(${images[currentIndex]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'brightness(0.7)',
              transition: 'background-image 0.5s ease-in-out',
            }}
          ></div>
        </div>

        {/* Content */}
        <div className="position-relative h-100 d-flex align-items-center" style={{ background: 'rgba(24, 29, 56, .7)', height: '100vh', paddingTop: '80px' }}>
          <div className="container position-relative h-100 d-flex align-items-center" >
            <div className="content-wrapper text-white" style={{ maxWidth: '600px' }}>
              <h2 className="h4 mb-4" style={{ color: '#7AB2B2' }}>Best Online Courses</h2>
              <h1 className="display-4 fw-bold mb-4">The Best Online Learning Platform</h1>
              <p className="lead mb-5" style={{ lineHeight: '1.7' }}>
                Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea sanctus eirmod elitr.
              </p>
              <div className="d-flex gap-3">
                <button className="btn btn-light px-4 py-2">Read More</button>
                <button onClick={JoinNow}
                  className="btn btn-outline-light text-white px-4 py-2"
                  style={{ backgroundColor: '#7AB2B2', borderColor: '#7AB2B2' }}
                >
                  Join Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Navigation */}
        <div className="position-absolute end-0 top-50 translate-middle-y me-4">
          <button
            className="btn btn-light mb-3 d-block"
            style={{ width: '50px', height: '50px' }}
            onClick={handlePrev}
          >
            <i className="bi bi-chevron-up"></i>
          </button>
          <button
            className="btn btn-light"
            style={{ width: '50px', height: '50px' }}
            onClick={handleNext}
          >
            <i className="bi bi-chevron-down"></i>
          </button>
        </div>
      </div>

      {/* Features and About Section */}
      <div className="features-section py-5" style={{ backgroundColor: '#f7f9fa' }}>

        <div className="text-center mb-5">
          <h2 className="text-teal mb-4">
            <span>―</span> About <span>―</span>
          </h2>
        </div>
        <div className="container">
          <div className="row g-4 mb-5">
            {features.map((feature, index) => (
              <div className="col-md-3" key={index}>
                <div className="card h-100 border-0 bg-teal-light text-center p-4" style={{ backgroundColor: '#7AB2B2' }}>
                  <i className={`bi ${feature.icon} display-4 mb-3`}></i>
                  <h5 className="card-title text-white mb-3">{feature.title}</h5>
                  <p className="card-text text-dark small">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="position-relative">
                <img
                  src={ImgAbout}
                  alt="About Us"
                  className="img-fluid rounded shadow"
                  style={{ objectFit: 'cover' }}
                />
                <div className="position-absolute top-0 start-0 w-100 h-100 rounded" style={{ background: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2))', opacity: 0.9 }}></div>
                <div className="position-absolute bottom-0 start-0 w-100 p-4">
                  <div className="d-flex justify-content-center">

                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="about-content">
                <h2 className="mb-4">Welcome to <span className="text-teal">My Platform</span></h2>
                <p className="mb-3">
                  Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea sanctus eirmod elitr.
                </p>
                <p className="mb-3">
                  Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea sanctus eirmod elitr.
                </p>
                <p className="mb-4">
                  Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea sanctus eirmod elitr.
                </p>
                <p className="mb-4">
                  Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea sanctus eirmod elitr.
                </p>
                <p className="mb-4">
                  Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea sanctus eirmod elitr.
                </p>
                <p className="mb-4">
                  Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea sanctus eirmod elitr.
                </p>
                <button className="btn btn-teal text-white px-4 py-2" style={{ backgroundColor: '#4db6ac', border: 'none', borderRadius: '25px' }}>
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Section */}
      <div className="course-section py-5" style={{ backgroundColor: '#f2f5f7' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="text-teal mb-4">
              <span>―</span> Course <span>―</span>
            </h2>
          </div>

          {/* Search Bar */}
          <div className="search-container my-5">
            <div className="search-wrapper mx-auto" style={{
              maxWidth: '650px',
              padding: '25px 30px',
            }}>
              <div className="input-group">
                <div className="input-group-prepend">
                  <span className="input-group-text bg-transparent border-0" style={{ padding: '0 0 0 15px' }}>

                  </span>
                </div>
                <input
                  type="text"
                  className="form-control border-0 bg-white shadow-none"
                  placeholder="Search for courses..."
                  style={{
                    padding: '25px',
                    height: '45px',
                    fontSize: '16px',
                    color: '#495057',
                    paddingLeft: '5px',
                    borderTopLeftRadius: '27px',
                    borderBottomLeftRadius: '27px'
                  }}
                />
                <div className="input-group-append">
                  <button
                    className="btn px-4"
                    style={{
                      backgroundColor: '#7AB2B2',
                      color: 'white',
                      height: '54px',
                      minWidth: '120px',
                      fontWeight: '500',
                      fontSize: '16px',
                      borderTopRightRadius: '27px',
                      borderBottomRightRadius: '27px',
                      boxShadow: '0 4px 10px rgba(122, 178, 178, 0.3)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-center mb-4">Popular Courses</h3>

          <div className="row g-4">
            {courses.map((course, index) => (
              <div className="col-md-4" key={index}>
                <div className="card border-0 h-100 shadow-sm course-card" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                  <div className="position-relative">
                    <img
                      src={course.image}
                      className="card-img-top"
                      alt={course.title}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="position-absolute bottom-0 start-0 w-100 p-3 d-flex justify-content-between">
                      {course.buttons.map((button, btnIndex) => (
                        <button
                          key={btnIndex}
                          className="btn btn-sm text-white"
                          style={{
                            backgroundColor: btnIndex === 1 ? '#3c6c75' : '#4db6ac',
                            borderRadius: '20px',
                            padding: '5px 15px',
                            fontSize: '14px'
                          }}
                        >
                          {button}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="card-body text-center" style={{ backgroundColor: '#d0e8e8' }}>
                    <h5 className="card-title mb-2">{course.title}</h5>
                    <div className="rating">
                      {[...Array(5)].map((_, starIndex) => (
                        <Star key={starIndex} filled={starIndex < course.rating} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pagination-dots d-flex justify-content-center gap-2 mt-5">
            {[...Array(4)].map((_, index) => (
              <button
                key={index}
                className={`dot ${activeSlide === index ? 'active' : ''}`}
                onClick={() => setActiveSlide(index)}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: activeSlide === index ? '#4db6ac' : '#ccc',
                  cursor: 'pointer'
                }}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Contact Section */}
      <div className="course-section py-5" style={{ backgroundColor: '#f2f5f7' }}>
        <div className="container">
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
                      style={{ backgroundColor: '#fff', border: 'none', minHeight: '160px', padding: '12px 15px' }}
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

      {/* Footer Section */}
      <footer style={{ backgroundColor: '#', color: '#fff', padding: '60px 0' }}>
        <div className="container">
          <div className="row">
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

            <div className="col-lg-3 col-md-6 mb-4">
              <h4 className="mb-4" style={{ fontSize: '20px', fontWeight: '600' }}>Quick Link</h4>
              <ul className="list-unstyled">
                {quickLinks.map((link, index) => (
                  <li key={index} className="mb-2">
                    <Link to={link.link} className="text-dark text-decoration-none" style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                      {link.title}
                    </Link>

                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 mb-4">
              <h4 className="mb-4" style={{ fontSize: '20px', fontWeight: '600' }}>Our Courses</h4>
              <ul className="list-unstyled">
                {coursesFooter.map((course, index) => (
                  <li key={index} className="mb-2">
                    <Link to={course.link} className="text-dark text-decoration-none" style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                      {course.title}
                    </Link>

                  </li>
                ))}
              </ul>
            </div>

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
    </div>
  );
};

export default HomePage;