import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Cart = () => {
  const { cartItems, updateQty, removeFromCart, itemsPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) return navigate("/login?redirect=/checkout");
    navigate("/checkout");
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty">
        <p>Your cart is empty.</p>
        <Link to="/products">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      {cartItems.map((item) => (
        <div key={item.product} className="cart-item">
          <img src={item.image} alt={item.name} />
          <span>{item.name}</span>
          <input
            type="number"
            min="1"
            max={item.stock}
            value={item.qty}
            onChange={(e) => updateQty(item.product, Number(e.target.value))}
          />
          <span>{(item.price * item.qty).toFixed(2)} tk</span>
          <button onClick={() => removeFromCart(item.product)}>Remove</button>
        </div>
      ))}

      <div className="cart-summary">
        <h2>Subtotal: {itemsPrice.toFixed(2)} tk</h2>
        <button onClick={handleCheckout}>Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
