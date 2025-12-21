import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';

const Cart = () => {
  const { cart, setCart, checkout } = useCart();
  const [showModal, setShowModal] = useState(false);
  const [userData, setUserData] = useState({ name: '', email: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Calculate total price
  const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

  // Update quantity handler
  const handleQuantity = async (id, delta) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    const newCart = cart.map(item => {
      const itemId = item._id ? String(item._id) : String(item.productId);
      if (itemId === String(id)) {
        const newQty = (item.quantity || 1) + delta;
        return { ...item, quantity: newQty > 1 ? newQty : 1 };
      }
      return item;
    });
    try {
      const res = await fetch(`http://localhost:5000/api/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ items: newCart })
      });
      if (res.ok) setCart(newCart);
    } catch (err) {
      console.error("Update quantity error:", err);
    }
  };

  // Clear cart handler
  const handleClearCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const res = await fetch(`http://localhost:5000/api/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ items: [] })
      });
      if (res.ok) setCart([]);
    } catch (err) {
      console.error("Clear cart error:", err);
    }
  };

  // Checkout handler
  const handleCheckout = () => {
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handlePay = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);
    // Simulate payment delay
    setTimeout(async () => {
      const result = await checkout(userData);
      setLoading(false);
      if (result.success) {
        setSuccess(true);
        setShowModal(false);
        setUserData({ name: '', email: '', address: '' });
      } else {
        setError('Payment failed. Please try again.');
      }
    }, 1200);
  };

  // Remove item handler
  const handleRemove = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const newCart = cart.filter(item => {
        const itemId = item._id ? String(item._id) : String(item.productId);
        return itemId !== String(id);
      });
      const res = await fetch(`http://localhost:5000/api/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ items: newCart })
      });
      if (res.ok) {
        setCart(newCart);
      }
    } catch (err) {
      console.error("Remove cart item error:", err);
    }
  };

  return (
    <div>
       <Navbar />
      <h2>Your Cart</h2>
      {success && (
        <div style={{ background: '#d4edda', color: '#155724', border: '1px solid #c3e6cb', borderRadius: 6, padding: 16, marginBottom: 16, textAlign: 'center', fontWeight: 500 }}>
          <span role="img" aria-label="check" style={{ fontSize: 22 }}>✔️</span> Order placed successfully! Thank you for your purchase.
        </div>
      )}
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item._id || item.productId} style={{ display: 'flex', alignItems: 'center', marginBottom: 24, borderBottom: '1px solid #eee', paddingBottom: 16 }}>
              <img
                src={
                  item.image
                    ? (item.image.startsWith('http')
                        ? item.image
                        : item.image.startsWith('/assets/images/')
                          ? item.image
                          : `/assets/images/${item.image.trim()}`)
                    : '/assets/images/battery.png'
                }
                alt={item.name}
                width="100"
                style={{ borderRadius: '8px', border: '1px solid #ccc', marginRight: 24 }}
                onError={e => { e.target.onerror = null; e.target.src = '/assets/images/battery.png'; }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0 }}>{item.name}</h3>
                <p style={{ margin: '8px 0' }}>₹{item.price}</p>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                  <button style={{ width: 28, height: 28, fontSize: 18, marginRight: 8 }} onClick={() => handleQuantity(item._id || item.productId, -1)}>-</button>
                  <span style={{ minWidth: 24, textAlign: 'center' }}>{item.quantity || 1}</span>
                  <button style={{ width: 28, height: 28, fontSize: 18, marginLeft: 8 }} onClick={() => handleQuantity(item._id || item.productId, 1)}>+</button>
                </div>
                <button style={{ background: '#e74c3c', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 16px', cursor: 'pointer' }} onClick={() => handleRemove(item._id || item.productId)}>Remove</button>
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32 }}>
            <button style={{ background: '#888', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 20px', cursor: 'pointer' }} onClick={handleClearCart}>Clear Cart</button>
            <h3 style={{ margin: 0 }}>Total: ₹{total}</h3>
            <button style={{ background: '#27ae60', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 20px', cursor: 'pointer' }} onClick={handleCheckout}>Checkout</button>
          </div>
        </>
      )}

      {/* Stylish Modal for Checkout */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.4)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 10, padding: 32, minWidth: 340, boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}>
            <h3 style={{ marginBottom: 18, textAlign: 'center' }}>Checkout</h3>
            <form onSubmit={handlePay}>
              <div style={{ marginBottom: 14 }}>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={userData.name}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
                />
              </div>
              <div style={{ marginBottom: 14 }}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={userData.email}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
                />
              </div>
              <div style={{ marginBottom: 18 }}>
                <textarea
                  name="address"
                  placeholder="Delivery Address"
                  value={userData.address}
                  onChange={handleInputChange}
                  required
                  rows={3}
                  style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
                />
              </div>
              <div style={{ marginBottom: 18, textAlign: 'center' }}>
                <span style={{ fontWeight: 500 }}>Total: </span>
                <span style={{ fontWeight: 700, color: '#27ae60', fontSize: 18 }}>₹{total}</span>
              </div>
              {error && <div style={{ color: '#e74c3c', marginBottom: 10 }}>{error}</div>}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ background: '#888', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 20px', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" disabled={loading} style={{ background: '#27ae60', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 20px', cursor: 'pointer', minWidth: 100 }}>
                  {loading ? 'Processing...' : 'Pay'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
