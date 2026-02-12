
import { useState } from "react";
import API from "../../api";
import { useNavigate, Link } from "react-router-dom";
import './Login.css'
import { customAlert } from "../../utils/customAlert";

function AdminLogin(){
  const [uid,setUid]=useState("");
  const [password,setPassword]=useState("");
  const navigate=useNavigate();

  const adminlogin=async()=>{
    if(!uid || !password) return customAlert("Please fill in all fields");
    try {
      const res=await API.get(`/admin?uid=${uid}&password=${password}`);
      if(res.data.length>0){
        const admin=res.data[0];
        localStorage.setItem("admin",JSON.stringify(admin));
        if(admin.role==="Admin") navigate("/admin");
      } else customAlert("No admin found-invalid");
    } catch(err) {
      customAlert("Login error: " + err.message);
    }
  }

  return(
    <div className="login-wrapper">
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      
      <div className="container-fluid h-100">
        <div className="row h-100 g-0">
          <div className="col-12 d-flex align-items-center justify-content-center">
            <div className="login-card-wrapper">
              <div className="card border-0 shadow-lg login-card">
                <div className="card-body p-5">
                  <div className="text-center mb-4">
                    <h2 className="fw-bold mb-2 gradient-text">Admin Login</h2>
                    <p className="text-muted">Manage your platform</p>
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label text-muted small fw-semibold">ADMIN ID</label>
                    <input
                      type="text"
                      className="form-control form-control-lg simple-input"
                      placeholder="Enter your admin ID"
                      onChange={(e) => setUid(e.target.value)}
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label text-muted small fw-semibold">PASSWORD</label>
                    <input
                      type="password"
                      className="form-control form-control-lg simple-input"
                      placeholder="Enter your password"
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  
                  <button onClick={adminlogin} className="btn btn-lg w-100 mb-4 modern-btn" style={{background: "linear-gradient(135deg, #ee0979, #ff6a00) !important", boxShadow: "0 10px 30px rgba(238, 9, 121, 0.4) !important"}}>
                    <span>Sign In</span>
                    <i className="bi bi-arrow-right ms-2"></i>
                  </button>
                  
                  <div className="text-center">
                    <p className="text-muted mb-0">
                      <Link to="/" className="gradient-link fw-semibold">← Back to Student Login</Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default AdminLogin;
