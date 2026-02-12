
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
    }).then(() => window.location.reload())
    .catch(err => customAlert("Check-in failed: " + err.message));
  }

  const checkOut = async(id) => {
    const endpoint = currentUser.role === "Teacher" ? "/TeacherAttendance" : "/attendance";
    await API.patch(`${endpoint}/${id}`, {
      checkOut: new Date().toLocaleTimeString()
    }).then(() => window.location.reload())
    .catch(err => customAlert("Check-out failed: " + err.message));
  }

  return(
    <div className="">
      <h3>Attendance</h3>
      <button onClick={checkIn}>Check In</button>
      <table className="table table-bordered">
        <thead>
          <tr><th>Date</th><th>Check In</th><th>Check Out</th></tr>
        </thead>
        <tbody>
          {records.map(r=>(
            <tr key={r.id}>
              
              <td>{r.date}</td>
              <td>{r.checkIn}</td>
              <td>
                {r.checkOut || 
                  <button onClick={()=>checkOut(r.id)}>Check Out</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export default Attendance;
