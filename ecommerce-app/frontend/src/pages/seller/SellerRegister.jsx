import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";

const SellerRegister = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    shopName: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register({ ...form, role: "seller" });
      toast.success("Seller account created! You can start listing products.");
      navigate("/seller/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-page seller-auth">
      <h1>Become a Seller</h1>
      <p className="auth-subtitle">Open your shop and start listing products today.</p>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Shop Name"
          value={form.shopName}
          onChange={(e) => setForm({ ...form, shopName: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
          minLength={6}
        />
        <button type="submit">Create Seller Account</button>
      </form>
      <p>
        Already selling with us? <Link to="/seller/login">Seller Login</Link>
      </p>
      <p>
        Just here to shop? <Link to="/register">Customer Register</Link>
      </p>
    </div>
  );
};

export default SellerRegister;