import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";

const ADMIN_EMAIL = "shanjidatina123@gmail.com";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617] text-cyan-400 text-2xl">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.email !== ADMIN_EMAIL) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617] text-center px-6">
        <div>
          <h1 className="text-4xl font-bold text-red-500">
            Access Denied
          </h1>
          <p className="text-gray-300 mt-4">
            You are not authorized to access the Admin Dashboard.
          </p>
        </div>
      </div>
    );
  }

  return children;
};

export default PrivateRoute;