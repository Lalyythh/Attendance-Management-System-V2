
import { useState,useEffect } from "react";
import API from "../../api";
import './style.css'
import { customAlert } from "../../utils/customAlert";


function Attendance(){
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const teacher = JSON.parse(localStorage.getItem("teacher") || "null");
  const currentUser = user || teacher;
  
  const [records,setRecords]=useState([]);

  useEffect(()=>{
    if(currentUser?.id){
      const endpoint = currentUser.role === "Teacher" ? "/TeacherAttendance" : "/attendance";
      API.get(endpoint)
      .then(res=>{
        // Filter records to only show current user's attendance
        const userRecords = res.data.filter(record => record.user_id === currentUser.id);
        setRecords(userRecords);
      })
      .catch(err=>console.error("Attendance fetch error:", err));
    }
  },[currentUser]);

  const checkIn = async() => {
    if(!currentUser) return customAlert("User not found");
    
    const endpoint = currentUser.role === "Teacher" ? "/TeacherAttendance" : "/attendance";
    await API.post(endpoint, {
      user_name: currentUser.name,
      user_id: currentUser.id,
      user_role: currentUser.role,
      date: new Date().toISOString().split("T")[0],
      checkIn: new Date().toLocaleTimeString(),
      checkOut: null
    }).then(() => {
      customAlert("Checked in successfully!");
      setTimeout(() => window.location.reload(), 1000);
    })
    .catch(err => customAlert("Check-in failed: " + err.message));
  }

  const checkOut = async(id) => {
    const endpoint = currentUser.role === "Teacher" ? "/TeacherAttendance" : "/attendance";
    await API.patch(`${endpoint}/${id}`, {
      checkOut: new Date().toLocaleTimeString()
    }).then(() => {
      customAlert("Checked out successfully!");
      setTimeout(() => window.location.reload(), 1000);
    })
    .catch(err => customAlert("Check-out failed: " + err.message));
  }

  return(
    <div className="card mb-4">
      <div className="card-body">
        <h3 className="card-title mb-4">My Attendance</h3>
        
        <div className="mb-4">
          <button className="btn btn-success btn-lg" onClick={checkIn}>
            <i className="bi bi-check-circle me-2"></i>
            Check In
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr><td colSpan="4" className="text-center text-muted">No attendance records found</td></tr>
              ) : (
                records.map(r=>(
                  <tr key={r.id}>
                    <td>{r.date}</td>
                    <td>{r.checkIn}</td>
                    <td>
                      {r.checkOut ? r.checkOut : 
                        <button className="btn btn-warning btn-sm" onClick={()=>checkOut(r.id)}>
                          Check Out
                        </button>
                      }
                    </td>
                    <td>
                      <span className={`badge ${r.checkOut ? 'bg-success' : 'bg-warning text-dark'}`}>
                        {r.checkOut ? 'Complete' : 'In Progress'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
export default Attendance;
