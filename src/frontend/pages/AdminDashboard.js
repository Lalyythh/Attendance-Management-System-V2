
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
    <div className="container">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
         <h2>Admin Dashboard</h2>
         <div>
           <span style={{marginRight: '20px', fontSize: '16px'}}>Welcome, <strong>{admin?.name || "Admin"}</strong></span>
           <Link to='/' className="btn btn-primary btn-sm" onClick={logout}>Logout</Link>
         </div>
      </div>
      
      <ManageUsers/>
      <ApproveLeaves/>
      <Reports/>
    </div>
  )
}
export default AdminDashboard;
