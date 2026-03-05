import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './Footer'
import Logo from '../images/logo.png';
import ImgHome from '../images/ImgHome.jpg';
import ImgAbout from '../images/about.jpg';
import '../Style/About1.css';
const PlatformFeatures = () => {


    const ScrollToTop = () => {
      const { pathname } = useLocation();
  
      useEffect(() => {
        window.scrollTo(0, 0);
      }, [pathname]);
  
      return null;
    };
  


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


  const navigate = useNavigate();

  const JoinNow = () => {
    navigate('/Login');
  };


  return (
    <div >
      <div className="features-section py-5" style={{ backgroundColor: '#f7f9fa' }}>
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
        <h1 className="display-3 text-white animated slideInDown">About</h1>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb justify-content-center">
            <li className="breadcrumb-item">
              <Link className="text-white" to="/">Home</Link>
            </li>
            <li className="breadcrumb-item text-white active" aria-current="page">About</li>
          </ol>
        </nav>
      </div>
    </div>
  </div>
</div>

      {/* Header End */}

      <div className="text-center mb-5">
            <h2 className="text-teal mb-4">
              <span>―</span> About <span>―</span>
            </h2>
          </div>

          {/* Features Cards */}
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

          {/* About Section */}
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="position-relative">
              <img
                  src={ImgAbout}
                  alt="About Us"
                  className="img-fluid rounded shadow"
                  style={{ objectFit: 'cover' }}
                />
                {/* Added brick wall texture overlay for image */}
                <div className="position-absolute top-0 start-0 w-100 h-100 rounded" style={{ background: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2))', opacity: 0.9 }}></div>
                {/* Backpack on shelf illustration */}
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

export default PlatformFeatures;