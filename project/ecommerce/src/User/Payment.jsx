import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

export default function PaymentPage({ user }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState('UPI'); // default

  useEffect(() => {
    axios.get('http://localhost:3000/view')
      .then(res => setCart(res.data))
      .catch(err => console.error(err));
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  async function handlePayment() {
    try {
      setLoading(true);

      // Simulate payment ID if not COD
      const paymentId = method === 'Cash on Delivery'
        ? 'COD-' + uuidv4().slice(0, 6)
        : 'PAY-' + uuidv4().slice(0, 6);

      const orderPayload = {
        orderId: 'ORD-' + uuidv4().slice(0, 8),
        user: {
          userId: user._id,
          username: user.username,
          email: user.email
        },
        products: cart.map(c => ({
          productname: c.productname,
          price: c.price,
          quantity: c.quantity,
          image: c.image
        })),
        paymentId,
        paymentMethod: method,       // << NEW FIELD
        status: method === 'Cash on Delivery' ? 'Pending' : 'Paid'
      };

      await axios.post('http://localhost:3000/addorder', orderPayload);

      alert('Order placed successfully!');
      // clear cart / navigate
    } catch (err) {
      console.error(err);
      alert('Payment failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="payment-page">
      <h2>Checkout</h2>

      <div className="payment-methods">
        <label>
          <input
            type="radio"
            value="UPI"
            checked={method === 'UPI'}
            onChange={e => setMethod(e.target.value)}
          /> UPI
        </label>
        <label>
          <input
            type="radio"
            value="Cash on Delivery"
            checked={method === 'Cash on Delivery'}
            onChange={e => setMethod(e.target.value)}
          /> Cash on Delivery
        </label>
        <label>
          <input
            type="radio"
            value="Card"
            checked={method === 'Card'}
            onChange={e => setMethod(e.target.value)}
          /> Card / NetBanking
        </label>
      </div>

      {cart.map(item => (
        <div key={item._id} className="cart-item">
          <span>{item.productname}</span>
          <span>₹{item.price} × {item.quantity}</span>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
      <button disabled={loading} onClick={handlePayment}>
        {loading ? 'Processing…' : 'Place Order'}
      </button>
    </div>
  );
}