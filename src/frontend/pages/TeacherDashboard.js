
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
    <div className="container">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
        <h2>Teacher/Staff Dashboard</h2>
        <div>
          <span style={{marginRight: '20px', fontSize: '16px'}}>Welcome, <strong>{teacher?.name || "Teacher"}</strong></span>
          <Link to='/' className="btn btn-primary btn-sm" onClick={logout}>Logout</Link>
        </div>
      </div>
      <table className="table table-bordered">
        <thead>
          <tr><th>Name</th><th>Role</th></tr>
        </thead>
        <tbody>
          {users.map(u=>(
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Attendance/>
      <Leave/>
      
    </div>
  )
}
export default TeacherDashboard;
