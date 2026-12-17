import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../cotex/AuthContext";

export function AdminRoute({ children }) {
  const { role, user } = useAuth();

  return !user ? (
    <Navigate to="/login" />
  ) : role === "admin" || role === "super_admin" ? (
    children
  ) : (
    <Navigate to="/" />
  );
}

export function PrivateRoute({ children }) {
  const { user } = useAuth();

  return user ? children : <Navigate to="/login" />;
}
