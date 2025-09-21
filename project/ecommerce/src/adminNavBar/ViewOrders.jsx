import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ViewOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/vieworders")
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>All Orders</h2>
      {orders.map(o => (
        <div key={o._id} className="order-card">
          <h3>Order ID: {o.orderId}</h3>
          <p>User: {o.user.username} ({o.user.email})</p>
          <p>Payment ID: {o.paymentId}</p>
          <p>Status: {o.status}</p>
          <ul>
            {o.products.map((p, idx) => (
              <li key={idx}>
                {p.productname} — ₹{p.price} × {p.quantity}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}