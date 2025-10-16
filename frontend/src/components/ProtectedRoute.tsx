import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: JSX.Element;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = localStorage.getItem("AUTH_TOKEN");

  if (!token) {
    return <Navigate to="/auth/login" replace />;
  }

  return children;
}
