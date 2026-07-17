import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { fetchOrderById, cancelOrder } from "../api/services/orderService";
import OrderStatusTracker from "../components/OrderStatusTracker";
import Loader from "../components/Loader";

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadOrder = () => {
    fetchOrderById(id).then(setOrder).finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleCancel = async () => {
    if (!window.confirm("Cancel this order?")) return;
    try {
      await cancelOrder(id);
      toast.success("Order cancelled");
      loadOrder();
    } catch (err) {
      toast.error(err.response?.data?.message || "Cancellation failed");
    }
  };

  if (loading) return <Loader />;
  if (!order) return <p>Order not found.</p>;

  return (
    <div className="order-details-page">
      <h1>Order #{order._id}</h1>
      <OrderStatusTracker status={order.status} />

      {["pending", "processing"].includes(order.status) && (
        <button onClick={handleCancel} className="cancel-btn">Cancel Order</button>
      )}

      <h2>Items</h2>
      {order.orderItems.map((item) => (
        <div key={item.product} className="order-item">
          <img src={item.image} alt={item.name} />
          <span>{item.name}</span>
          <span>x{item.qty}</span>
          <span>{(item.price * item.qty).toFixed(2)} tk</span>
        </div>
      ))}

      <h2>Shipping Address</h2>
      <p>
        {order.shippingAddress.street}, {order.shippingAddress.city},{" "}
        {order.shippingAddress.state} {order.shippingAddress.postalCode},{" "}
        {order.shippingAddress.country} — {order.shippingAddress.phone}
      </p>

      <h2>Payment</h2>
      <p>Method: {order.paymentMethod} ({order.isPaid ? "Paid" : "Not paid yet"})</p>

      <h2>Order Summary</h2>
      <p>Items: {order.itemsPrice.toFixed(2)} tk</p>
      <p>Shipping: {order.shippingPrice.toFixed(2)} tk</p>
      <p>Tax: {order.taxPrice.toFixed(2)} tk</p>
      <h3>Total: {order.totalPrice.toFixed(2)} tk</h3>
    </div>
  );
};

export default OrderDetails;
