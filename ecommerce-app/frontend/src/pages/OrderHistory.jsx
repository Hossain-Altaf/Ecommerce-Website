import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchMyOrders } from "../api/services/orderService";
import Loader from "../components/Loader";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyOrders().then(setOrders).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="order-history-page">
      <h1>My Orders</h1>
      {orders.length === 0 && <p>You haven't placed any orders yet.</p>}
      <table>
        <thead>
          <tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o._id}</td>
              <td>{new Date(o.createdAt).toLocaleDateString()}</td>
              <td>{o.totalPrice.toFixed(2)} tk</td>
              <td className={`status-${o.status}`}>{o.status}</td>
              <td><Link to={`/orders/${o._id}`}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderHistory;
