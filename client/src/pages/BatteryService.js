import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';


const BatteryService = () => {
  return (
    <>
        <Navbar />

      {/* Header Section */}
      <header className="bg-primary text-white text-center py-5" style={{ backgroundImage: `url(${require('../assets/images/paplate2.jpg')})`, backgroundSize: 'cover' }}>
        <h1>Powering Your Life with Quality Batteries</h1>
        <p>Explore Our Wide Range of Batteries for Every Need</p>
        <a href="#products" className="btn btn-light btn-lg">Shop Now</a>
      </header>

      {/* About Us */}
      <section className="container my-5">
        <h2 className="text-center">Who We Are</h2>
        <p className="text-center">
          At Battery Showroom, we are dedicated to providing top-quality batteries for all your needs. With years of experience in the industry, we offer a wide selection of batteries for automotive, industrial, and consumer electronics. Our knowledgeable staff is here to help you find the perfect battery solution.
        </p>
      </section>

      {/* Services */}
      <section className="container my-5">
        <h2 className="text-center">Our Services</h2>
        <ul className="list-group">
          <li className="list-group-item">Battery Testing - Free battery testing to ensure your battery is in optimal condition.</li>
          <li className="list-group-item">Battery Installation - Professional installation services for all types of batteries.</li>
          <li className="list-group-item">Battery Recycling - Environmentally responsible recycling of old batteries.</li>
          <li className="list-group-item">Consultation Services - Expert advice on choosing the right battery for your needs.</li>
        </ul>
      </section>

      {/* Products */}
      <section id="products" className="container my-5">
        <h2 className="text-center">Our Products</h2>
        <div className="row">
          {[
            {
              img: require('../assets/images/tata38B20Rpng.png'),
              title: "Automotive Batteries",
              desc: "Reliable batteries for cars, trucks, and motorcycles.",
              link: "/four-wheeler"
            },
            {
              img: require('../assets/images/exideindustrial.png'),
              title: "Industrial Batteries",
              desc: "Heavy-duty batteries for industrial applications.",
              link: "/inverter"
            },
            {
              img: require('../assets/images/exideXP1500.jpg'),
              title: "Comercial Vehical battery",
              desc: "Batteries for Truck & all controction machines.",
              link: "/truck"
            },
            {
              img: require('../assets/images/amaronNT800F51R.jpg'),
              title: "Junrator battery",
              desc: "Batteries for all type of Junrator machines.",
              link: "/truck"
            },
          ].map((product, idx) => (
            <div className="col-md-3 d-flex align-items-stretch" key={idx}>
              <div className="product-card" style={{ height: '100%', minHeight: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box' }}>
                <img src={product.img} alt={product.title} className="product-image" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                <h5 className="card-title" style={{ marginTop: '15px' }}>{product.title}</h5>
                <p className="card-text">{product.desc}</p>
                <Link to={product.link} className="btn btn-primary mt-auto">View Products</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />

    </>
  );
};

export default BatteryService;
