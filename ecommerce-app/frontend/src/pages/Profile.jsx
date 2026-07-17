import { useState } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

const Profile = () => {
  const { user, updateUserInfo } = useAuth();
  const [form, setForm] = useState({
    name: user.name,
    phone: user.phone || "",
    shopName: user.shopName || "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put("/users/profile", form);
      updateUserInfo(data);
      toast.success("Profile updated");
      setForm({ ...form, password: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="profile-page">
      <h1>My Profile</h1>
      <p className="auth-subtitle">
        {user.role === "seller" ? `Seller account — ${user.email}` : user.email}
      </p>
      <form onSubmit={handleSubmit} className="product-form">
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Name"
        />
        <input
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="Phone"
        />
        {user.role === "seller" && (
          <input
            value={form.shopName}
            onChange={(e) => setForm({ ...form, shopName: e.target.value })}
            placeholder="Shop Name"
          />
        )}
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="New password (optional)"
        />
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
};

export default Profile;