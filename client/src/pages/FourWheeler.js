import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard'; // Reusable ProductCard component
import '../styles/pages.css';

const FourWheeler = () => {

   const addToCart = async (product) => {
    const username = localStorage.getItem('username');
    if (!username) {
        alert("Please login first");
        return;
    }

    try {
        await fetch('http://localhost:5000/cart/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, item: product }),
        });

        alert(`${product.name} added to cart!`);
    } catch (err) {
        console.error(err);
        alert("Failed to add item to cart.");
    }
};

    const fourWheelerBatteries = [
        { name: 'Exide Epiq 35L', price: 5000, details: 'High performance battery with a 42-month warranty.', image: 'exide epiq.png' },
        { name: 'Exide Matrix 40B20L', price: 4700, details: 'Reliable battery with excellent cold cranking amps.', image: 'exidematrix.png' },
        { name: 'Exide Eko 60L', price: 5800, details: 'Durable battery designed for long performance.', image: 'exide eko .png' },
        { name: 'Amaron 36B20L', price: 4000, details: 'Lightweight and easy to install battery,and best in durability.', image: 'amaron 36b20l.png' },
        { name: 'Amaron Flo 38B20L', price: 4700, details: 'Reliable battery with excellent cold cranking amps.', image: 'Amaron flo 38b20l.png' },
        { name: 'Amaron Flo 40B20L', price: 4900, details: 'Compact design for easy handling and installation.', image: 'amaron flo 40b20l.png' },
        { name: 'Tata 38B20R', price: 4300, details: 'High capacity battery for extended use,and high perfomance also.', image: 'tata38B20Rpng.png' },
        { name: 'Tata 40B20L', price: 4900, details: 'Designed for optimal performance in all conditions.', image: 'tata40B20L.png' },
        { name: 'Tata Din 65L', price: 8300, details: 'Perfect for daily commuting and long drives,special batteries.', image: 'tataDIN65L.png' },
    ];

    return (
        <>
            <Navbar />
            <div className="container mt-5">
                <h1 className="text-center">Shop Batteries</h1>
                <p className="text-center">Browse through our wide range of batteries from top brands.</p>

                <h2 className="mt-4">Four-Wheeler Batteries</h2>
                <div className="row">
                    {fourWheelerBatteries.map((battery, index) => (
                        <div className="col-md-4" key={index}>
                            <ProductCard
                                name={battery.name}
                                price={battery.price}
                                details={battery.details}
                                image={`/assets/images/${battery.image}`}
                                onAddToCart={addToCart}
                            />
                        </div>
                    ))}
                </div>

                <br />
            </div>
            <Footer />
        </>
    );
};

export default FourWheeler;
