import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TwoWheeler from './pages/TwoWheeler'; // Create these pages similarly
import FourWheeler from './pages/FourWheeler';
import Tractor from './pages/Tractor';
import Truck from './pages/Truck';
import Inverter from './pages/Inverter';
import BatteryService from './pages/BatteryService';
import InverterService from './pages/InverterService';
// import Warranty from './pages/Warranty';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Import Bootstrap CSS (if not already in index.html or public/index.html)
import 'bootstrap/dist/css/bootstrap.min.css';
// Import your custom CSS files
import './styles/main.css';
import './styles/components.css';
import './styles/pages.css';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/two-wheeler" element={<TwoWheeler />} />
                <Route path="/four-wheeler" element={<FourWheeler />} />
                <Route path="/tractor" element={<Tractor />} />
                <Route path="/truck" element={<Truck />} />
                <Route path="/inverter" element={<Inverter />} />
                <Route path="/battery-service" element={<BatteryService />} />
                <Route path="/inverter-service" element={<InverterService />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                {/* Add other routes as needed */}
            </Routes>
        </Router>
    );
}

export default App;
