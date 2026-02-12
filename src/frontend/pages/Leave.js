
import { useState,useEffect } from "react";
import API from "../../api";
import './style.css'
import { customAlert } from "../../utils/customAlert";

function Leave(){
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const teacher = JSON.parse(localStorage.getItem("teacher") || "null");
  const currentUser = user || teacher;
  const [leaves,setLeaves]=useState([]);
  const [leaveType,setLeaveType]=useState("Sick Leave");
  const [startDate,setStartDate]=useState("");
  const [endDate,setEndDate]=useState("");
  const [reason,setReason]=useState("");

  useEffect(()=>{
    if(currentUser?.id){
      API.get("/leaveRequests")
      .then(res=>{
        // Filter requests to only show current user's leaves
        const userLeaves = res.data.filter(leave => leave.user_id === currentUser.id);
        setLeaves(userLeaves);
      })
      .catch(err=>console.error("Leave fetch error:", err));
    }
  },[currentUser]);

  const apply = async() => {
    if(!currentUser) return customAlert("User not found");
    if(!startDate || !endDate || !reason) return customAlert("Please fill all fields");
    
    await API.post("/leaveRequests", {
      user_id: currentUser.id,
      user_name: currentUser.name,
      leave_type: leaveType,
      start_date: startDate,
      end_date: endDate,
      reason,
      status: "Pending",
      created_at: new Date().toISOString()
    })
    .then(() => {
      customAlert("Leave request submitted successfully!");
      setTimeout(() => window.location.reload(), 1000);
    })
    .catch(err => customAlert("Leave request failed: " + err.message));
  }

  const getStatusBadge = (status) => {
    const colors = {
      "Pending": "badge bg-warning text-dark",
      "Approved": "badge bg-success",
      "Rejected": "badge bg-danger"
    };
    return colors[status] || "badge bg-secondary";
  }

  return(
    <div className="card mb-4">
      <div className="card-body">
        <h3 className="card-title mb-4">Leave Management</h3>
        
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label className="form-label">Leave Type</label>
            <select 
              className="form-select" 
              value={leaveType}
              onChange={e=>setLeaveType(e.target.value)}
            >
              <option value="Sick Leave">Sick Leave</option>
              <option value="Holiday">Holiday</option>
              <option value="Absent">Absent</option>
            </select>
          </div>
          
          <div className="col-md-6">
            <label className="form-label">Reason</label>
            <input 
              type="text"
              className="form-control"
              placeholder="Enter reason for leave" 
              onChange={e=>setReason(e.target.value)}
            />
          </div>
          
          <div className="col-md-6">
            <label className="form-label">Start Date</label>
            <input 
              type="date"
              className="form-control"
              onChange={e=>setStartDate(e.target.value)}
            />
          </div>
          
          <div className="col-md-6">
            <label className="form-label">End Date</label>
            <input 
              type="date"
              className="form-control"
              onChange={e=>setEndDate(e.target.value)}
            />
          </div>
          
          <div className="col-12">
            <button className="btn btn-primary" onClick={apply}>
              Apply for Leave
            </button>
          </div>
        </div>

        <h5 className="mb-3">My Leave Requests</h5>
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {leaves.length === 0 ? (
                <tr><td colSpan="5" className="text-center text-muted">No leave requests found</td></tr>
              ) : (
                leaves.map(l=>(
                  <tr key={l.id}>
                    <td>{l.leave_type || "N/A"}</td>
                    <td>{l.start_date || "N/A"}</td>
                    <td>{l.end_date || "N/A"}</td>
                    <td>{l.reason}</td>
                    <td><span className={getStatusBadge(l.status)}>{l.status}</span></td>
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
export default Leave;
