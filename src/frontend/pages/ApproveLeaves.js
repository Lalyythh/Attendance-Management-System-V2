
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
    <div className="card bg-light text-dark">
      <h3>Approve Leaves</h3>

      <table className="table table-bordered">
          <thead className="table-primary">
          <tr><th>Name</th><th>Reason</th><th>Leave Status</th><th>Approve </th><th>Reject</th></tr>
        </thead>
        <tbody>
          {leaves.map(l=>(
            <tr key={l.id}>
              
              <td>{l.user_name}</td>
              <td>{l.reason}</td>
              <td><span style={getStatusStyle(l.status)}>{l.status}</span></td>
              <td>
                <button className="btn btn-success" onClick={()=>update(l.id,"Approved")} style={{background: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)"}}>Approve</button>
              </td>
              <td>
                <button className="btn btn-danger" onClick={()=>update(l.id,"Rejected")} style={{background: "linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)"}}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
        
      </table>
     
    </div>
  )
}
export default ApproveLeaves;
