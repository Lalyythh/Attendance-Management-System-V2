
import { Link } from "react-router-dom";
import Attendance from "./Attendance";
import Leave from "./Leave";
import './style.css'

function StudentDashboard(){
  const student = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("teacher");
    localStorage.removeItem("admin");
  }
  
  return(
    <div className="container mt-4">
      <div className="card mb-4 border-0 shadow-sm" style={{background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"}}>
        <div className="card-body text-white">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="mb-2 mb-md-0">
              <h2 className="mb-1">Student Dashboard</h2>
              <p className="mb-0 opacity-75">Welcome back, <strong>{student?.name || "Student"}</strong></p>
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
      
      <Attendance/>
      <Leave/>
    </div>
  )
}
export default StudentDashboard;
