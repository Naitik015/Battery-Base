import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard'; // Reusable ProductCard component
import '../styles/pages.css';

const Truck = () => {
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

    const truckBatteries = [
        { name: 'Exide XP1000', price: 10000, details: 'High capacity battery for heavy-duty trucks.', image: 'exideXP1000.jpg' },
        { name: 'Exide XP1300', price: 13500, details: 'Reliable battery with excellent performance in cold weather.', image: 'exideXP1300.jpg' },
        { name: 'Exide XP1500', price: 18000, details: 'Durable battery designed for long-haul trucking.', image: 'exideXP1500.jpg' },
        { name: 'Amaron NT700E41R', price: 10000, details: 'High performance battery for heavy-duty applications.', image: 'amaronNT700E41R.png' },
        { name: 'Amaron NT800F51R', price: 12200, details: 'Engineered for reliability in extreme conditions.', image: 'amaronNT800F51R.jpg' },
        { name: 'Amaron NTX00D04R 150Ah', price: 15800, details: 'Designed for optimal performance in all weather conditions.', image: 'amaronNTX00D04R .png' },
        { name: 'Tata 105E41R', price: 10000, details: 'High capacity battery for long-lasting performance.', image: 'tata105E41R.png' },
        { name: 'Tata Roadstar135', price: 15200, details: 'Reliable battery for heavy-duty trucks.', image: 'tataRoadstar135.png' },
        { name: 'Tata Roadstar150', price: 16100, details: 'Designed for optimal performance in all conditions.', image: 'tataRoadstar-150.png' },
    ];

    return (
        <>
            <Navbar />
            <div className="container mt-5">
                <h1 className="text-center">Shop Batteries</h1>
                <p className="text-center">Browse through our wide range of batteries from top brands.</p>

                <h2 className="mt-4">Truck Batteries</h2>
                <div className="row">
                    {truckBatteries.map((battery, index) => (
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

export default Truck;
