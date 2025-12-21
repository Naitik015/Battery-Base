import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard'; // Reusable ProductCard component
import '../styles/pages.css';

const TwoWheeler = () => {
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

    const twoWheelerBatteries = [
        { name: 'Exide XL-TZ4A', price: 1350, details: 'Compact and lightweight battery for motorcycles.', image: 'exideXLTZ4A.jpg' },
        { name: 'Exide TZ5A', price: 1350, details: 'High performance battery with a 2-year warranty.', image: 'exidetz5.jpg' },
        { name: 'Exide 5LB', price: 1650, details: 'Durable battery designed for long performance.', image: 'exide5lb.jpg' },
        { name: 'Amaron BTZ4L', price: 1200, details: 'Lightweight and easy to install battery,long duyrability.', image: 'AMARONBTZ4L.jpg' },
        { name: 'Amaron BTZ5L', price: 1500, details: 'Reliable battery with excellent cold cranking amps.', image: 'amaronbtz5l.png' },
        { name: 'Amaron 5LB', price: 1600, details: 'Compact design for easy handling and installation.', image: 'amron5lb.png' },
        { name: 'Tata YTZ4', price: 1300, details: 'High capacity battery for extended use.', image: 'tataytz4.png' },
        { name: 'Tata Ytz5', price: 1550, details: 'Designed optimal performance all conditions.', image: 'tataYTZ5-Battery.png' },
        { name: 'Tata Ytz6V', price: 1600, details: 'Perfect for daily commuting and long rides.', image: 'tataYTZ6V.png' },
    ];

    return (
        <>
            <Navbar />
            <div className="container mt-5">
                <h1 className="text-center">Shop Batteries</h1>
                <p className="text-center">Browse through our wide range of batteries from top brands.</p>

                <h2 className="mt-4">Two-Wheeler Batteries</h2>
                <div className="row">
                    {twoWheelerBatteries.map((battery, index) => (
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

export default TwoWheeler;
