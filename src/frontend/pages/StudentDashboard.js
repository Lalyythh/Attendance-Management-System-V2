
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
    <div className="container">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
        <h2>Student Dashboard</h2>
        <div>
          <span style={{marginRight: '20px', fontSize: '16px'}}>Welcome, <strong>{student?.name || "Student"}</strong></span>
          <Link to='/' className="btn btn-primary btn-sm" onClick={logout}>Logout</Link>
        </div>
      </div>
      <Attendance/>
      <Leave/>
    </div>
  )
}
export default StudentDashboard;
