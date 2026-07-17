import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Blocks access unless a user is logged in
const PrivateRoute = () => {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
