
import ManageUsers from "./ManageUsers";
import ApproveLeaves from "./ApproveLeaves";
import Reports from "./Reports";
import './style.css'
import { Link } from "react-router-dom";

function AdminDashboard(){
  const admin = JSON.parse(localStorage.getItem("admin") || "null");
  
  const logout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("user");
    localStorage.removeItem("teacher");
  }
  
  return(
    <div className="container mt-4">
      <div className="card mb-4 border-0 shadow-sm" style={{background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"}}>
        <div className="card-body text-white">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="mb-2 mb-md-0">
              <h2 className="mb-1">Admin Dashboard</h2>
              <p className="mb-0 opacity-75">Welcome back, <strong>{admin?.name || "Admin"}</strong></p>
            </div>
            <div>
              <Link to='/' className="btn btn-light" onClick={logout} style={{minWidth: "100px"}}>
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <ManageUsers/>
      <ApproveLeaves/>
      <Reports/>
    </div>
  )
}
export default AdminDashboard;
