import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Blocks access unless logged-in user has admin role
const AdminRoute = () => {
  const { user, isAdmin } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return <Outlet />;
};

export default AdminRoute;
