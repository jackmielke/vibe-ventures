import { Navigate } from "react-router-dom";

// Redirect old /admin route to new /app/admin
const Admin = () => {
  return <Navigate to="/app/admin" replace />;
};

export default Admin;
