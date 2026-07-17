import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../api/services/orderService";

const Checkout = () => {
  const { cartItems, itemsPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    phone: "",
  });

  const shippingPrice = itemsPrice > 2000 ? 0 : 60;
  const taxPrice = Number((itemsPrice * 0.02).toFixed(2));
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const order = await placeOrder({
        orderItems: cartItems,
        shippingAddress: address,
      });
      clearCart();
      toast.success("Order placed successfully! Pay on delivery.");
      navigate(`/orders/${order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to place order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit} className="checkout-form">
        <h2>Shipping Address</h2>
        {["street", "city", "state", "postalCode", "country", "phone"].map((field) => (
          <input
            key={field}
            name={field}
            placeholder={field[0].toUpperCase() + field.slice(1)}
            value={address[field]}
            onChange={handleChange}
            required={field !== "state"}
          />
        ))}

        <h2>Payment Method</h2>
        <p>Cash on Delivery (COD) — pay when your order arrives.</p>

        <div className="order-summary">
          <p>Items: {itemsPrice.toFixed(2)} tk</p>
          <p>Shipping: {shippingPrice.toFixed(2)} tk</p>
          <p>Tax: {taxPrice.toFixed(2)} tk</p>
          <h3>Total: {totalPrice.toFixed(2)} tk</h3>
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Placing order..." : "Place Order"}
        </button>
      </form>
    </div>
  );
};

export default Checkout;
