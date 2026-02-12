import { useState } from "react";
import API from "../../api";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";
import { customAlert } from "../../utils/customAlert";

function Login() {
  const [uid, setUid] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    if(!uid || !password) return customAlert("Please fill in all fields");
    try {
      const res = await API.get(`/users?uid=${uid}&password=${password}`);
      console.log(res.data)
      if (res.data.length > 0) {
        const user = res.data[0];
        localStorage.setItem("user", JSON.stringify(user));
        if (user.role === "Student")
           navigate("/student");
      } else customAlert("Invalid Credentials");
    } catch(err) {
      customAlert("Login error: " + err.message);
    }
  };

  return (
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
                    <h2 className="fw-bold mb-2 gradient-text">Student Portal</h2>
                    <p className="text-muted">Sign in to access your dashboard</p>
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label text-muted small fw-semibold">STUDENT ID</label>
                    <input
                      type="text"
                      className="form-control form-control-lg simple-input"
                      placeholder="Enter your student ID"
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
                  
                  <button onClick={login} className="btn btn-lg w-100 mb-4 modern-btn">
                    <span>Sign In</span>
                    <i className="bi bi-arrow-right ms-2"></i>
                  </button>
                  
                  <div className="text-center mb-4">
                    <p className="text-muted mb-0">
                      New Student? <Link to="/register" className="gradient-link fw-semibold">Create Account</Link>
                    </p>
                  </div>
                  
                  <hr className="my-4" />
                  
                  <div className="text-center">
                    <p className="text-muted small mb-3">OTHER PORTALS</p>
                    <div className="d-flex gap-3 justify-content-center">
                      <Link to="/teacherlogin" className="portal-link">
                        <div className="portal-badge">
                          <span className="portal-text">Teacher</span>
                        </div>
                      </Link>
                      <Link to="/adminlogin" className="portal-link">
                        <div className="portal-badge">
                          <span className="portal-text">Admin</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Login;
