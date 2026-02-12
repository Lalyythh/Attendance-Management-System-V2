import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const teacher = JSON.parse(localStorage.getItem("teacher") || "null");
  const admin = JSON.parse(localStorage.getItem("admin") || "null");
  const isAuthed = Boolean(user || teacher || admin);
  return isAuthed ? children : <Navigate to="/" />;
}

export default PrivateRoute;
