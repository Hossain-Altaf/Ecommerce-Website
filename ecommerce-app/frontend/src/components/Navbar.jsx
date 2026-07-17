import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { user, logout, isAdmin, isSeller } = useAuth();
  const { cartItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(keyword ? `/products?keyword=${encodeURIComponent(keyword)}` : "/products");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">ShopEase</Link>

      <form onSubmit={handleSearch} className="navbar-search">
        <input
          type="text"
          placeholder="Search products..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="navbar-links">
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {user ? (
          <>
            <Link to="/profile">Profile</Link>
            {!isSeller && !isAdmin && <Link to="/orders">My Orders</Link>}
            {isSeller && <Link to="/seller/products">My Shop</Link>}
            {isAdmin && <Link to="/admin/dashboard">Admin</Link>}
            <span className="navbar-user">Hi, {user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/seller/login" className="sell-link">Sell on ShopEase</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;