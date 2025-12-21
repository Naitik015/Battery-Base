import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useEffect } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

const InverterService = () => {
  useEffect(() => {
    // mimic init function if needed
    console.log('Inverter Service Page Loaded');
  }, []);

  return (
    <>
        <Navbar />
     
      {/* Header */}
      <header
        className="bg-primary text-white text-center py-5"
        style={{ background: `url(${require('../assets/images/paplate2.jpg')}) center center / cover no-repeat` }}
      >
        <h1>Reliable Inverter Services</h1>
        <p>Your Trusted Partner for Inverter Solutions</p>
        <a href="#services" className="btn btn-light btn-lg">Learn More</a>
      </header>

      {/* About Us Section */}
      <section className="container my-5">
        <h2 className="text-center">Who We Are</h2>
        <p className="text-center">
          At Shree Geeta Battery Service, we specialize in providing top-notch inverter services. Our experienced
          technicians are dedicated to ensuring your inverter systems operate efficiently and reliably. We offer a
          comprehensive range of services to meet all your inverter needs.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="container my-5">
        <h2 className="text-center">Our Inverter Services</h2>
        <ul className="list-group">
          <li className="list-group-item">Inverter Installation - Professional installation of all types of inverters.</li>
          <li className="list-group-item">Inverter Repair - Quick and efficient repair services for malfunctioning inverters.</li>
          <li className="list-group-item">Battery Replacement - Replacement services for inverter batteries.</li>
          <li className="list-group-item">Consultation Services - Expert advice on choosing the right inverter for your needs.</li>
        </ul>
      </section>

      {/* Products Section */}
      <section id="products" className="container my-5">
        <h2 className="text-center">Our Inverter Products</h2>
        <div className="row">
          {[
            'luminous Eco Volt Neo 850 .png',
            'luminous Eco Watt neo 2300.png',
            'Amaze 1075plu.jpg',
            'Amaze 4500+.jpg'
          ].map((img, index) => (
            <div className="col-md-3 d-flex align-items-stretch" key={index}>
              <div className="card" style={{ height: '100%', minHeight: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box' }}>
                <img src={require(`../assets/images/${img}`)} style={{ width: '100%', height: '180px', objectFit: 'cover' }} className="card-img-top" alt={`Product ${index}`} />
                <div className="card-body text-center" style={{ flexGrow: 1 }}>
                  <a href="/inverter" className="btn btn-primary mt-auto">View Products</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


    <Footer />
    </>
  );
};

export default InverterService;
