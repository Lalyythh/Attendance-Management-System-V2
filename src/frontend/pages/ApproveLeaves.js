
import { useState,useEffect } from "react";
import API from '../../api'
import './style.css'

function ApproveLeaves(){
  const [leaves,setLeaves]=useState([]);

  useEffect(()=>{
    API.get("/leaveRequests").then(res=>setLeaves(res.data));
  },[]);

  const update=async(id,status)=>{
    await API.patch(`/leaveRequests/${id}`,{status});
    window.location.reload();
  }

  const getStatusStyle = (status) => {
    switch(status) {
      case "Approved":
        return {background: "#d4edda", color: "#155724", fontWeight: "600", padding: "6px 12px", borderRadius: "6px"};
      case "Pending":
        return {background: "#fff3cd", color: "#856404", fontWeight: "600", padding: "6px 12px", borderRadius: "6px"};
      case "Rejected":
        return {background: "#f8d7da", color: "#721c24", fontWeight: "600", padding: "6px 12px", borderRadius: "6px"};
      default:
        return {};
    }
  }

  return(
    <div className="card mb-4 bg-light text-dark">
      <div className="card-body">
        <h3 className="card-title mb-4">Approve Leave Requests</h3>

        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-primary">
              <tr>
                <th>Name</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.length === 0 ? (
                <tr><td colSpan="7" className="text-center text-muted">No leave requests found</td></tr>
              ) : (
                leaves.map(l=>(
                  <tr key={l.id}>
                    <td>{l.user_name}</td>
                    <td>{l.leave_type || "N/A"}</td>
                    <td>{l.start_date || "N/A"}</td>
                    <td>{l.end_date || "N/A"}</td>
                    <td>{l.reason}</td>
                    <td><span style={getStatusStyle(l.status)}>{l.status}</span></td>
                    <td>
                      {l.status === "Pending" ? (
                        <>
                          <button 
                            className="btn btn-success btn-sm me-2" 
                            onClick={()=>update(l.id,"Approved")}
                            style={{background: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)"}}
                          >
                            Approve
                          </button>
                          <button 
                            className="btn btn-danger btn-sm" 
                            onClick={()=>update(l.id,"Rejected")}
                            style={{background: "linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)"}}
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span className="text-muted">No action needed</span>
                      )}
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
export default ApproveLeaves;
