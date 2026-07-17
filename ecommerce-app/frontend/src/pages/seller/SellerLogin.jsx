import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";

const SellerLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(form.email, form.password);
      if (data.role !== "seller" && data.role !== "admin") {
        toast.error("This account is not registered as a seller.");
        return;
      }
      navigate("/seller/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page seller-auth">
      <h1>Seller Login</h1>
      <p className="auth-subtitle">Manage your shop and product listings.</p>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>
        New seller? <Link to="/seller/register">Create a seller account</Link>
      </p>
      <p>
        Shopping instead? <Link to="/login">Customer Login</Link>
      </p>
    </div>
  );
};

export default SellerLogin;