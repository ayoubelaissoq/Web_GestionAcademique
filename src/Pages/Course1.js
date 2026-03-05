import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './Footer'
import Logo from '../images/logo.png';
import ImgHome from '../images/ImgHome.jpg';
import '../Style/Course1.css';

const CourseSection = () => {



      const ScrollToTop = () => {
        const { pathname } = useLocation();
    
        useEffect(() => {
          window.scrollTo(0, 0);
        }, [pathname]);
    
        return null;
      };



  const [activeSlide, setActiveSlide] = useState(0);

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

  const totalSlides = 4; // Adjust based on number of pages

  const Star = ({ filled }) => (
    <span style={{ color: filled ? '#333' : '#ccc', marginRight: '2px' }}>★</span>
  );


  const navigate = useNavigate();

  const JoinNow = () => {
    navigate('/Login');
  };

  return (
    <div>
      <div className="course-section py-5" style={{ backgroundColor: '#f2f5f7' }}>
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
                  <h1 className="display-3 text-white animated slideInDown">Course</h1>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center">
                      <li className="breadcrumb-item">
                        <Link className="text-white" to="/">Home</Link>
                      </li>
                      <li className="breadcrumb-item text-white active" aria-current="page">Course</li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>

          {/* Header End */}
          {/* Course Header */}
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
                  padding: '15px',
                  height: '54px',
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

          {/* Popular Courses */}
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

          {/* Pagination */}
          <div className="pagination-dots d-flex justify-content-center gap-2 mt-5">
            {[...Array(totalSlides)].map((_, index) => (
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

export default CourseSection;