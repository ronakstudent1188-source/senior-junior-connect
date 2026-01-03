// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { getAuth } from "firebase/auth";

function ProtectedRoute({ children }) {
  const auth = getAuth();
  const user = auth.currentUser;

  // If no user is logged in, redirect to /login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
