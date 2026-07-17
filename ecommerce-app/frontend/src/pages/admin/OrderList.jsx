import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { fetchAllOrders, updateOrderStatus } from "../../api/services/orderService";
import Loader from "../../components/Loader";

const STATUS_OPTIONS = ["pending", "processing", "shipped", "delivered", "cancelled"];

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  const loadOrders = () => {
    setLoading(true);
    fetchAllOrders(filter ? { status: filter } : {})
      .then(setOrders)
      .finally(() => setLoading(false));
  };

  useEffect(loadOrders, [filter]);

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrderStatus(id, { status });
      toast.success("Order status updated");
      loadOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="admin-order-list">
      <div className="header-row">
        <h1>Orders</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <table>
          <thead>
            <tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Update</th><th></th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>{o._id}</td>
                <td>{o.user?.name} ({o.user?.email})</td>
                <td>{o.totalPrice.toFixed(2)} tk</td>
                <td className={`status-${o.status}`}>{o.status}</td>
                <td>
                  <select
                    value={o.status}
                    onChange={(e) => handleStatusChange(o._id, e.target.value)}
                    disabled={o.status === "cancelled"}
                  >
                    {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td><Link to={`/orders/${o._id}`}>View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OrderList;
