import { Link } from 'react-router-dom'; // Use Link for navigation
import { useEffect, useState } from 'react';

import cartIcon from '../assets/images/cart.png';
import logo from '../assets/images/logo.png'; // Import image directly
import '../styles/components.css'; // Import component-specific styles

const Navbar = () => {
    const [username, setUsername] = useState('');

        useEffect(() => {
            const storedUser = localStorage.getItem('username');
            if (storedUser) setUsername(storedUser);
        }, []);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img src={logo} className="rounded-circle me-2" style={{ height: '40px' }} alt="Logo" />
                    <span>Shree Geeta Battery Service</span>
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        <li className="nav-item dropdown">
                            <button
                                className="nav-link dropdown-toggle"
                                type="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                                style={{ textDecoration: 'none', background: 'none', border: 'none', padding: 0 }}
                            >
                                Shop Batteries
                            </button>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/Two-wheeler">Two Wheeler</Link></li>
                                <li><Link className="dropdown-item" to="/four-wheeler">Four Wheeler</Link></li>
                                <li><Link className="dropdown-item" to="/tractor">Tractor</Link></li>
                                <li><Link className="dropdown-item" to="/truck">Truck</Link></li>
                                <li><Link className="dropdown-item" to="/inverter">Inverter</Link></li>
                            </ul>
                        </li>
                        <li className="nav-item dropdown">
                            <button
                                className="nav-link dropdown-toggle"
                                type="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                                style={{ textDecoration: 'none', background: 'none', border: 'none', padding: 0 }}
                            >
                                Service
                            </button>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/battery-service">Battery service</Link></li>
                                <li><Link className="dropdown-item" to="/inverter-service">Inverter service</Link></li>
                            </ul>
                        </li>
                        {/* <li className="nav-item">
                            <Link className="nav-link" to="/warranty">Register Warranty</Link>
                        </li> */}
                      
                        <li className="nav-item">
                            <Link className="nav-link" to="/cart">
                                <img src={cartIcon} className="cart-icon" style={{ height: '25px' }} alt="Cart" />
                            </Link>
                        </li>
                      <ul className="navbar-nav ms-auto">
                            {username ? (
                                <>
                                <li className="nav-item">
                                    <span className="nav-link">Welcome, {username}</span>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className="nav-link btn btn-link"
                                        type="button"
                                        onClick={() => {
                                            localStorage.clear();
                                            window.location.href = '/login';
                                        }}
                                        style={{ padding: 0, border: 'none', background: 'none' }}
                                    >
                                        Logout
                                    </button>
                                </li>
                                </>
                            ) : (
                                <>
                                <li className="nav-item">
                                    <a className="nav-link" href="/login">Login</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="/signup">Signup</a>
                                </li>
                                </>
                            )}
                            </ul>

                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
