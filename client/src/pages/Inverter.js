import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard'; // Reusable ProductCard component
import '../styles/pages.css';

const Inverter = () => {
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

    const inverterProducts = [
        { name: 'Liminous Eco Volt Neo 1050', price: 7000, details: 'Compact inverter with 1000W output, ideal for home use.', image: 'inverter_model1.jpg' },
        { name: 'Liminous Eco Volt Neo 1650', price: 11000, details: 'High-efficiency inverter with 1650W output and LCD display.', image: 'inverter_model2.jpg' },
        { name: 'Luminous Eco Watt neo 2300', price: 20000, details: 'Powerful inverter with 2300W output, perfect for larger appliances.', image: 'luminous Eco Watt neo 2300.png' },
        { name: 'Luminous Eco Volt Neo 1250', price: 9000, details: 'Lightweight inverter with 1250W output, easy to transport.', image: 'luminous Eco Volt Neo 1250 .png' },
        { name: 'Amaze-aq-1275-plus-2', price: 8000, details: 'Durable inverter with 1275W output, suitable for outdoor use.', image: 'amaze-aq-1275-plus-2.jpg' },
        { name: 'Amaze 3875+', price: 25000, details: 'Advanced inverter with 3875W output and smart technology.', image: 'Amaze 3875.jpg' },
        { name: 'Amaze 4500+', price: 32000, details: 'High-capacity inverter with 4500W output for heavy-duty applications.', image: 'Amaze 4500+.jpg' },
        { name: 'Amaze 1075+', price: 6500, details: 'Compact design with 1075W output, perfect for small devices.', image: 'Amaze 1075plu.jpg' },
        { name: 'Liminous Eco Volt Neo 850', price: 5500, details: 'Reliable inverter with 850W output, ideal for home backup.', image: 'luminous Eco Volt Neo 850 .png' },
        { name: 'Exide 150Ah Battery', price: 19000, details: 'High-performance battery with 150Ah capacity, ideal for long backup.', image: 'exideindustrial.png' },
        { name: 'Luminous 200Ah Battery', price: 15500, details: 'Durable battery with 200Ah capacity, perfect for heavy usage.', image: 'luminous150ah.png' },
        { name: 'Tata 150Ah Battery', price: 16000, details: 'Reliable battery with 150Ah capacity, suitable for home and office use.', image: 'tata150ah.jpg' },
    ];

    return (
        <>
            <Navbar />
            <div className="container mt-5">
                <h1 className="text-center">Shop Inverters</h1>
                <p className="text-center">Explore our range of high-quality inverters from trusted brands.</p>

                <h2 className="mt-4">Inverters & Inverter Batteries</h2>
                <div className="row">
                    {inverterProducts.map((item, index) => (
                        <div className="col-md-4" key={index}>
                            <ProductCard
                                name={item.name}
                                price={item.price}
                                details={item.details}
                                image={`/assets/images/${item.image}`}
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

export default Inverter;
