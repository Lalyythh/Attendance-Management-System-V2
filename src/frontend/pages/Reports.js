
import { useState,useEffect } from "react";
import API from "../../api";
import './style.css'

function Reports(){
  const [attendance,setAttendance]=useState([]);
  const [leaveRequests,setLeaveRequests]=useState([]);
  const [activeTab,setActiveTab]=useState("attendance");
  const [filterDate,setFilterDate]=useState("");

  useEffect(()=>{
    API.get("/attendance").then(res=>setAttendance(res.data));
    API.get("/leaveRequests").then(res=>setLeaveRequests(res.data));
  },[]);

  const filteredAttendance = filterDate 
    ? attendance.filter(a => a.date === filterDate)
    : attendance;

  const filteredLeaves = filterDate
    ? leaveRequests.filter(l => 
        (l.start_date && l.start_date <= filterDate && l.end_date && l.end_date >= filterDate)
      )
    : leaveRequests;

  const getLeaveStats = () => {
    const pending = leaveRequests.filter(l => l.status === "Pending").length;
    const approved = leaveRequests.filter(l => l.status === "Approved").length;
    const rejected = leaveRequests.filter(l => l.status === "Rejected").length;
    return { pending, approved, rejected, total: leaveRequests.length };
  }

  const stats = getLeaveStats();

  return(
    <div className="card mb-4">
      <div className="card-body">
        <h3 className="card-title mb-4">Reports & Analytics</h3>
        
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body text-center">
                <h5>Total Attendance</h5>
                <h2>{attendance.length}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-warning text-dark">
              <div className="card-body text-center">
                <h5>Pending Leaves</h5>
                <h2>{stats.pending}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body text-center">
                <h5>Approved Leaves</h5>
                <h2>{stats.approved}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-danger text-white">
              <div className="card-body text-center">
                <h5>Rejected Leaves</h5>
                <h2>{stats.rejected}</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Filter by Date</label>
          <input 
            type="date" 
            className="form-control" 
            style={{maxWidth: "300px"}}
            value={filterDate}
            onChange={e=>setFilterDate(e.target.value)}
          />
          {filterDate && (
            <button className="btn btn-sm btn-secondary mt-2" onClick={()=>setFilterDate("")}>
              Clear Filter
            </button>
          )}
        </div>

        <ul className="nav nav-tabs mb-3">
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === "attendance" ? "active" : ""}`}
              onClick={()=>setActiveTab("attendance")}
            >
              Attendance Records
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === "leaves" ? "active" : ""}`}
              onClick={()=>setActiveTab("leaves")}
            >
              Leave Summary
            </button>
          </li>
        </ul>

        {activeTab === "attendance" && (
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Date</th>
                  <th>Check In</th>
                  <th>Check Out</th>
                </tr>
              </thead>
              <tbody>
                {filteredAttendance.length === 0 ? (
                  <tr><td colSpan="5" className="text-center text-muted">No attendance records found</td></tr>
                ) : (
                  filteredAttendance.map(a=>(
                    <tr key={a.id}>
                      <td>{a.user_name}</td>
                      <td>{a.user_role}</td>
                      <td>{a.date}</td>
                      <td>{a.checkIn}</td>
                      <td>{a.checkOut || "Not checked out"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "leaves" && (
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Reason</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeaves.length === 0 ? (
                  <tr><td colSpan="6" className="text-center text-muted">No leave requests found</td></tr>
                ) : (
                  filteredLeaves.map(l=>(
                    <tr key={l.id}>
                      <td>{l.user_name}</td>
                      <td>{l.leave_type || "N/A"}</td>
                      <td>{l.start_date || "N/A"}</td>
                      <td>{l.end_date || "N/A"}</td>
                      <td>{l.reason}</td>
                      <td>
                        <span className={`badge ${l.status === "Approved" ? "bg-success" : l.status === "Pending" ? "bg-warning text-dark" : "bg-danger"}`}>
                          {l.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
export default Reports;
