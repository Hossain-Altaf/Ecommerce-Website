import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SellerRoute = () => {
  const { user, isSeller, isAdmin } = useAuth();
  if (!user) return <Navigate to="/seller/login" replace />;
  if (!isSeller && !isAdmin) return <Navigate to="/" replace />;
  return <Outlet />;
};

export default SellerRoute;