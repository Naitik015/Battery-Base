import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import '../styles/pages.css';

const Tractors = () => {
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

    const tractorBatteries = [
        { name: 'Exide EY700', price: 8300, details: 'Heavy-duty battery designed for agricultural use.', image: 'EXIDE700R.jpg' },
        { name: 'Exide KI80T', price: 8700, details: 'Reliable battery with high capacity for tractors.', image: 'exideKI80T.jpg' },
        { name: 'Exide KI88L', price: 9000, details: 'Designed for optimal performance in harsh conditions.', image: 'exide88l.jpg' },
        { name: 'Amaron 95D26R', price: 8000, details: 'High capacity battery for extended agricultural use.', image: 'amaronbl700.jpg' },
        { name: 'Amaron Bl800R', price: 8500, details: 'Durable battery designed for heavy-duty applications.', image: 'amaron800l.jpg' },
        { name: 'Amaron 600H29L', price: 9000, details: 'High performance battery for agricultural machinery.', image: 'amaron600H29l.jpg' },
        { name: 'Tata 65D26R', price: 8500, details: 'Engineered for reliability in tough conditions,and  best performance', image: 'tata65D26R.png' },
        { name: 'Tata TG800R', price: 8600, details: 'Designed for optimal performance in all agricultural tasks.', image: 'tatatg800r.png' },
        { name: 'Tata 95E41LT', price: 8740, details: 'Heavy-duty battery for long-lasting performance.', image: 'tata90.png' },
    ];

    return (
        <>
            <Navbar />
            <div className="container mt-5">
                <h1 className="text-center">Shop Batteries</h1>
                <p className="text-center">Browse through our wide range of batteries from top brands.</p>

                <h2 className="mt-4">Tractor Batteries</h2>
                <div className="row">
                    {tractorBatteries.map((battery, index) => (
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

export default Tractors;
