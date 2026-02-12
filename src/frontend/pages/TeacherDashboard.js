
import { Link } from "react-router-dom";
import Attendance from "./Attendance";
import Leave from "./Leave";
import './style.css'
import { useState,useEffect } from "react";
import API from "../../api";


function TeacherDashboard(){
   const teacher = JSON.parse(localStorage.getItem("teacher") || "null");
   const[users,setUsers]=useState([])
  useEffect(()=>{
      API.get("/users").then(res=>setUsers(res.data));
    },[]);

    const logout = () => {
      localStorage.removeItem("teacher");
      localStorage.removeItem("user");
      localStorage.removeItem("admin");
    }

  return(
    <div className="container mt-4">
      <div className="card mb-4 border-0 shadow-sm" style={{background: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)"}}>
        <div className="card-body text-white">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="mb-2 mb-md-0">
              <h2 className="mb-1">Teacher Dashboard</h2>
              <p className="mb-0 opacity-75">Welcome back, <strong>{teacher?.name || "Teacher"}</strong></p>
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

      <div className="card mb-4">
        <div className="card-body">
          <h4 className="card-title mb-4">Student List</h4>
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-light">
                <tr><th>Name</th><th>Email</th><th>Role</th></tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr><td colSpan="3" className="text-center text-muted">No students found</td></tr>
                ) : (
                  users.map(u=>(
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td><span className="badge bg-info">{u.role}</span></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Attendance/>
      <Leave/>
      
    </div>
  )
}
export default TeacherDashboard;
