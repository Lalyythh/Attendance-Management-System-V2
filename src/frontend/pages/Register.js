
import { useState } from "react";
import API from "../../api";
import { useNavigate, Link } from "react-router-dom";
import './Login.css'
import { customAlert } from "../../utils/customAlert";

function Register(){
  const [form,setForm]=useState({id:"",uid:"",name:"",email:"",password:"",role:"Student"});
  const navigate=useNavigate();

  const submit=async()=>{
    if(!form.id || !form.uid || !form.name || !form.email || !form.password) {
      return customAlert("Please fill in all fields");
    }
    try {
      if(form.role==="Teacher"){
        await API.post("/teachers",form);
      }
      else{
        await API.post("/users",form);
      }
      customAlert("Registered Successfully");
      navigate("/");
    } catch(err) {
      customAlert("Registration error: " + err.message);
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
            <div className="login-card-wrapper" style={{maxWidth: "550px"}}>
              <div className="card border-0 shadow-lg login-card">
                <div className="card-body p-5">
                  <div className="text-center mb-4">
                    <h2 className="fw-bold mb-2 gradient-text">Create Account</h2>
                    <p className="text-muted">Register to get started</p>
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label text-muted small fw-semibold">ID</label>
                      <input
                        type="text"
                        className="form-control simple-input"
                        placeholder="Enter ID"
                        onChange={e=>setForm({...form,id:e.target.value})}
                      />
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label text-muted small fw-semibold">UID</label>
                      <input
                        type="text"
                        className="form-control simple-input"
                        placeholder="Enter UID"
                        onChange={e=>setForm({...form,uid:e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label text-muted small fw-semibold">FULL NAME</label>
                    <input
                      type="text"
                      className="form-control simple-input"
                      placeholder="Enter your full name"
                      onChange={e=>setForm({...form,name:e.target.value})}
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label text-muted small fw-semibold">EMAIL</label>
                    <input
                      type="email"
                      className="form-control simple-input"
                      placeholder="Enter your email"
                      onChange={e=>setForm({...form,email:e.target.value})}
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label text-muted small fw-semibold">PASSWORD</label>
                    <input
                      type="password"
                      className="form-control simple-input"
                      placeholder="Create a password"
                      onChange={e=>setForm({...form,password:e.target.value})}
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label text-muted small fw-semibold">ROLE</label>
                    <select 
                      className="form-select simple-input"
                      onChange={e=>setForm({...form,role:e.target.value})}
                    >
                      <option value="Student">Student</option>
                      <option value="Teacher">Teacher</option>
                    </select>
                  </div>
                  
                  <button onClick={submit} className="btn btn-lg w-100 mb-3 modern-btn">
                    <span>Create Account</span>
                    <i className="bi bi-arrow-right ms-2"></i>
                  </button>
                  
                  <div className="text-center">
                    <p className="text-muted mb-0">
                      Already have an account? <Link to="/" className="gradient-link fw-semibold">Sign In</Link>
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
export default Register;
