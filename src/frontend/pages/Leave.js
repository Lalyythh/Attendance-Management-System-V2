
import { useState,useEffect } from "react";
import API from "../../api";
import './style.css'
import { customAlert } from "../../utils/customAlert";

function Leave(){
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const teacher = JSON.parse(localStorage.getItem("teacher") || "null");
  const currentUser = user || teacher;
  const [leaves,setLeaves]=useState([]);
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
    await API.post("/leaveRequests", {
      user_id: currentUser.id,
      user_name: currentUser.name,
      reason,
      status: "Pending"
    })
    .then(() => window.location.reload())
    .catch(err => customAlert("Leave request failed: " + err.message));
  }

  return(
    <div className="">
      <h3>Leave</h3>
      <input placeholder="Reason" onChange={e=>setReason(e.target.value)}/>
      <button onClick={apply}>Apply</button>
      <ul>
        {leaves.map(l=>(
          <li key={l.id}>{l.reason} - {l.status}</li>
        ))}
      </ul>
    </div>
  )
}
export default Leave;
