import 'bootstrap/dist/css/bootstrap.min.css';
import { useCart } from '../context/CartContext'; // ✅ import context

export default function ProductCard({ name, price, image, details, _id }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      productId: _id,
      name,
      price,
      image,
      quantity: 1
    });
  };


  return (
    <div className="product-card">
      <img src={image} className="product-image" alt={name} />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">₹{price}</p>
        {details && <p className="card-text">{details}</p>}
        <button className="btn btn-primary" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
