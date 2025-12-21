import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import wbanner from '../assets/images/wbanner.jpg';
import batteryIcon from '../assets/images/battery.png';
import inverterIcon from '../assets/images/inverter (2).png';
import motorbikeIcon from '../assets/images/motorbike.png';
import carIcon from '../assets/images/car.png';
import truckIcon from '../assets/images/truck.png';
import inverterModelIcon from '../assets/images/inverter.png';
import '../styles/pages.css';

const Warranty = () => {
    const [productType, setProductType] = useState(null);
    const [specificProduct, setSpecificProduct] = useState(null);

    const showOptions = (type) => {
        setProductType(type);
        setSpecificProduct(null); // Reset specific product when type changes
    };

    const selectCategory = (categoryName) => {
        setSpecificProduct(categoryName);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        alert('Registration Successful!');
        // You might want to clear the form or redirect here
        event.target.reset();
        setProductType(null);
        setSpecificProduct(null);
    };

    return (
        <>
            <Navbar />
            <div className="banner-container">
                <img src={wbanner} className="banner" alt="Banner for Battery/Inverter Registration" />
                <div className="overlay">
                    <h1>Register Your Batteries/Inverters</h1>
                    <strong>It's simple, useful and Paperless!</strong>
                    <span>Register your SF Battery/Inverters online and view your Battery/Inverters warranty details anytime, anywhere!</span>
                    <a href="#r" className="btn btn-primary">Register Now</a>
                </div>
            </div>

            <div className="container p-3" id="r">
                <h2 className="text-center">Product Registration</h2>
                <ul className="nav nav-tabs justify-content-start" id="myTab" role="tablist">
                    <li className="nav-item">
                        <a className="nav-link active" id="registration-tab" data-bs-toggle="tab" href="#registration" role="tab" aria-controls="registration" aria-selected="true">Registration</a>
                    </li>
                </ul>
                <div className="tab-content" id="myTabContent">
                    <div className="tab-pane fade show active" id="registration">
                        <div className="mt-3">
                            <h5>Select Product Type</h5>
                            <div className="d-flex flex-wrap justify-content-center category-tabs">
                                <div className={`each-category category col-auto pt-2 pb-2 mb-0 px-4 ${productType === 'battery' ? 'selected-category' : ''}`} onClick={() => showOptions('battery')}>
                                    <img src={batteryIcon} alt="Battery" />
                                    <p className="mt-3 mb-2">Battery</p>
                                </div>
                                <div className={`each-category category col-auto pt-2 pb-2 mb-0 px-4 ${productType === 'home-ups' ? 'selected-category' : ''}`} onClick={() => showOptions('home-ups')}>
                                    <img src={inverterIcon} alt="Home UPS" />
                                    <p className="mt-3 mb-2">Home UPS</p>
                                </div>
                            </div>
                        </div>

                        {productType && (
                            <div id="productOptions" className="mt-3">
                                <h5>Select Specific Product</h5>
                                {productType === 'battery' && (
                                    <div id="batteryOptions" className="d-flex flex-wrap category-tabs">
                                        <div className={`each-category category col-auto pt-2 pb-2 mb-0 px-4 ${specificProduct === 'Two Wheeler' ? 'selected-category' : ''}`} onClick={() => selectCategory('Two Wheeler')}>
                                            <img src={motorbikeIcon} alt="Two Wheeler" />
                                            <p className="mt-3 mb-2">Two Wheeler</p>
                                        </div>
                                        <div className={`each-category category col-auto pt-2 pb-2 mb-0 px-4 ${specificProduct === 'Automotive' ? 'selected-category' : ''}`} onClick={() => selectCategory('Automotive')}>
                                            <img src={carIcon} alt="Automotive" />
                                            <p className="mt-3 mb-2">Automotive</p>
                                        </div>
                                        <div className={`each-category category col-auto pt-2 pb-2 mb-0 px-4 ${specificProduct === 'Truck' ? 'selected-category' : ''}`} onClick={() => selectCategory('Truck')}>
                                            <img src={truckIcon} alt="Truck" />
                                            <p className="mt-3 mb-2">Truck</p>
                                        </div>
                                    </div>
                                )}
                                {productType === 'home-ups' && (
                                    <div id="homeUpsOptions" className="d-flex flex-wrap category-tabs">
                                        <div className={`each-category category col-auto pt-2 pb-2 mb-0 px-4 ${specificProduct === 'Home UPS Model 1' ? 'selected-category' : ''}`} onClick={() => selectCategory('Home UPS Model 1')}>
                                            <img src={inverterModelIcon} alt="Home UPS Model 1" />
                                            <p className="mt-3 mb-2">Home UPS Model 1</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {specificProduct && (
                            <form id="vehicularForm" className="mt-4" onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group col-md-4">
                                        <label htmlFor="serialNumber">Battery Serial Number *</label>
                                        <input type="text" className="form-control" id="serialNumber" placeholder="Battery Serial Number" required />
                                    </div>
                                    <div className="form-group col-md-4">
                                        <label htmlFor="dateOfPurchase">Date Of Purchase *</label>
                                        <input type="date" className="form-control" id="dateOfPurchase" required />
                                    </div>
                                    <div className="form-group col-md-4">
                                        <label htmlFor="dealerName">Dealer Name *</label>
                                        <input type="text" className="form-control" id="dealerName" placeholder="Dealer Name" required />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="customerName">Customer Name *</label>
                                    <input type="text" className="form-control" id="customerName" placeholder="Customer Name" required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="customerEmail">Customer Email *</label>
                                    <input type="email" className="form-control" id="customerEmail" placeholder="Customer Email" required />
                                </div>
                                <button type="submit" className="btn btn-primary">Register</button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
            <br />
            <br />
            <Footer />
        </>
    );
};

export default Warranty;
