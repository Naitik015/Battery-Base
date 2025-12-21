import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/pages.css'; 
import '../styles/components.css'; 

const Home = () => {
    useEffect(() => {
        // Initialize any JavaScript functions that run on page load
        // For example, if you had an 'init()' function in scripts.js
        // You would call it here or integrate its logic directly.
        const fadeElements = document.getElementsByClassName('fade-in');
        checkVisibility(fadeElements);
        window.onscroll = () => {
            checkVisibility(fadeElements);
        };

        return () => {
            window.onscroll = null; 
        };
    }, []);

    const checkVisibility = (elements) => {
        const windowHeight = window.innerHeight;
        const scrollY = window.scrollY;

        for (let i = 0; i < elements.length; i++) {
            const elementOffset = elements[i].getBoundingClientRect().top + scrollY;

            if (scrollY + windowHeight > elementOffset + 100) {
                elements[i].classList.add('visible');
            }
        }
    };

    return (
        <>
            <Navbar />
            <div id="carouselExampleIndicators" className="carousel slide mt-5" data-bs-ride="carousel">
            {/* Indicators */}
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>

            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src={require('../assets/images/set.png')} className="d-block w-100" style={{ height: '550px', objectFit: 'cover' }} alt="High-Performance Batteries" />
                    <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100 w-100 bg-dark bg-opacity-50 position-absolute top-0 start-0">
                        <h2 className="fw-bold text-white">High-Performance Batteries</h2>
                        <p className="lead text-light">Get power that lasts longer with top-quality battery solutions.</p>
                    </div>
                </div>

                <div className="carousel-item">
                    <img src={require('../assets/images/tractor.png')} className="d-block w-100" style={{ height: '550px', objectFit: 'cover' }} alt="Reliable and Durable" />
                    <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100 w-100 bg-dark bg-opacity-50 position-absolute top-0 start-0">
                        <h2 className="fw-bold text-white">Reliable and Durable</h2>
                        <p className="lead text-light">Built to handle rugged terrain and tough conditions.</p>
                    </div>
                </div>

                <div className="carousel-item">
                    <img src={require('../assets/images/shop.jpg')} className="d-block w-100" style={{ height: '550px', objectFit: 'cover' }} alt="Visit Our Store" />
                    <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100 w-100 bg-dark bg-opacity-50 position-absolute top-0 start-0">
                        <h2 className="fw-bold text-white">Visit Our Store</h2>
                        <p className="lead text-light">Expert support and wide range of batteries in stock.</p>
                    </div>
                </div>
            </div>

            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>


            <br />
            <br />

            <h2 className="text-center fade-in">There's Batteries for Every Need</h2>
            <div className="container mt-4">
                <div className="row">
                    <div className="col-6 col-md-4 col-lg-2">
                        <a href="/two-wheeler" className="card text-center card-link">
                            <img className="img-fluid" src={require('../assets/images/motorbike.png')} alt="Two-Wheeler" />
                            <h5>Two-Wheeler</h5>
                        </a>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <a href="/four-wheeler" className="card text-center card-link">
                            <img className="img-fluid" src={require('../assets/images/car.png')} alt="Four-Wheeler" />
                            <h5>Four-Wheeler</h5>
                        </a>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2 ">
                        <a href="/truck" className="card text-center card-link">
                            <img className="img-fluid" src={require('../assets/images/truck.png')} alt="Truck" />
                            <h5>Truck</h5>
                        </a>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <a href="/tractor" className="card text-center card-link">
                            <img className="img-fluid" src={require('../assets/images/tracktor.png')} alt="Tractor" />
                            <h5>Tractor</h5>
                        </a>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <a href="/inverter" className="card text-center card-link">
                            <img className="img-fluid pb-4" src="https://amaron-prod-images.s3.ap-south-1.amazonaws.com/2022-07/Invrtor-battery.png" alt="Inverter Batteries" />
                            <h5 className="pt-5">Inverter Batteries</h5>
                        </a>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <a href="/inverter" className="card text-center card-link">
                            <img className="img-fluid" src={require('../assets/images/inverter.png')} alt="Inverter" />
                            <h5>Inverter</h5>
                        </a>
                    </div>
                </div>
            </div>

            <br />

            <h2 className="text-center fade-in">Offers</h2>
            <div className="container mt-4">
                <div className="banner">
                    <img src={require('../assets/images/banner.jpg')} alt="Offers Banner" />
                    <div className="card-container">
                        <div className="row">
                            <div className="col-6 mb-3">
                                <div className="card ">
                                    <img style={{ height: 'fit-content' }} src={require('../assets/images/setl.jpg')} alt="Offer 1" />
                                </div>
                            </div>
                            <div className="col-6 mb-3">
                                <div className="card ">
                                    <img src={require('../assets/images/of.jpg')} style={{ height: 'fit-content' }} alt="Offer 2" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <br />
            <br />
            <h2 className="text-center fade-in">NEW IN BATTERIES</h2>
            <div className="container mt-4">
                <div className="banner">
                    <img src={require('../assets/images/banner1.jpg')} alt="New in Batteries Banner" />
                    <div className="card-containerl">
                        <div className="row">
                            <div className="col-6 mb-3">
                                <div className="card ">
                                    <img src={require('../assets/images/exideindustrial.png')} style={{ height: 'fit-content' }} alt="New Battery 1" />
                                </div>
                            </div>
                            <div className="col-6 mb-3">
                                <div className="card text-center">
                                    <img src={require('../assets/images/a-tubalar.png')} style={{ height: 'fit-content' }} alt="New Battery 2" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <br />
            <br />
            <br />

            <h2 className="text-center fade-in">Our Location</h2>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <a href="https://www.google.com/maps/place/SHREE+GEETA+BATTERY+SERVICE/@21.7439513,70.6102856,17z/data=!3m1!4b1!4m6!3m5!1s0x39581974d1b151a7:0x2402939388349377!8m2!3d21.7439513!4d70.6128605!16s%2Fg%2F11ty2vgt1x!5m1!1e4?authuser=0&entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D">
                            <img src={require('../assets/images/map.png')} width="100%" height="450" style={{ border: 0, borderRadius: '1%', cursor: 'pointer' }} alt="Our Location" />
                        </a>
                    </div>
                </div>
            </div>
            <br />
            <br />
            <br />
            <Footer />
        </>
    );
};

export default Home;
