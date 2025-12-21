import React from 'react';
import twitterIcon from '../assets/images/twitter.png'; // Assuming you have these images
import linkedinIcon from '../assets/images/linkedin.png';
import facebookIcon from '../assets/images/facebook.png';
import instagramIcon from '../assets/images/insta.png';
import youtubeIcon from '../assets/images/Youtube-icon.png';
import '../styles/components.css'; // Import component-specific styles

const Footer = () => {
    return (
        <footer className="bg-dark text-white py-4">
            <div className="container">
                <div className="row">
                    <div className="col-md-6 text-center text-md-left">
                        <h1>About us</h1>
                        <p className="mt-2">24X7 CARE</p>
                        <p>
                            <strong>98257 59066</strong><br />
                            <small>(Toll Free Number, India)</small><br />
                            <a href="mailto:savaliyanaitik74@gmail.com" className="text-white">savaliyanaitik74@gmail.com</a>
                        </p>
                    </div>
                    <div className="col-md-6 text-center">
                        <h5>Follow Us:</h5>
                        <a href="https://twitter.com/amaronofficial" className="text-white mx-2">
                            <img src={twitterIcon} width="20" height="18" alt="Twitter" />
                        </a>
                        <a href="https://www.linkedin.com/company/amaronofficial/" className="text-white mx-2">
                            <img src={linkedinIcon} width="18" height="18" alt="LinkedIn" />
                        </a>
                        <a href="https://www.facebook.com/amaronofficial" className="text-white mx-2">
                            <img src={facebookIcon} width="11" height="18" alt="Facebook" />
                        </a>
                        <a href="https://www.instagram.com/amaron.india/" className="text-white mx-2">
                            <img src={instagramIcon} width="18" height="18" alt="Instagram" />
                        </a>
                        <a href="https://www.youtube.com/channel/UCzKkN7529wM58nxoWZGTECA" className="text-white mx-2">
                            <img src={youtubeIcon} width="24" height="18" alt="YouTube" />
                        </a>
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col text-center">
                        <p>Want to purchase? <a href="/pitstoplocator" className="text-white">Locate PITSTOP</a></p>
                    </div>
                </div>
            </div>
            <p className="text-center">&copy; 2023 Shree Geeta Battery Service. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
