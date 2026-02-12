
import { useState,useEffect } from "react";
import API from "../../api";
import './style.css'
import { customAlert } from "../../utils/customAlert";

function ManageUsers(){
  const [users,setUsers]=useState([]);
  const [teacher,setTeacher]=useState([]);
  const [showAddForm,setShowAddForm]=useState(false);
  const [newUser,setNewUser]=useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "Student",
    uid: ""
  });

  useEffect(()=>{
    API.get("/users").then(res=>setUsers(res.data));
    API.get("/teachers").then(res=>setTeacher(res.data));
  },[]);

  const deleteUser=async(id)=>{
    if(window.confirm("Are you sure you want to delete this user?")){
      await API.delete(`/users/${id}`);
      customAlert("User deleted successfully!");
      setTimeout(() => window.location.reload(), 1000);
    }
  }
  
  const deleteteacher=async(id)=>{
    if(window.confirm("Are you sure you want to delete this teacher?")){
      await API.delete(`/teachers/${id}`);
      customAlert("Teacher deleted successfully!");
      setTimeout(() => window.location.reload(), 1000);
    }
  }

  const addUser = async(e) => {
    e.preventDefault();
    if(!newUser.name || !newUser.email || !newUser.password || !newUser.uid) {
      return customAlert("Please fill all fields");
    }
    
    const endpoint = newUser.role === "Teacher" ? "/teachers" : "/users";
    const userData = {
      ...newUser,
      id: Date.now().toString(),
      created_at: new Date().toISOString()
    };

    try {
      await API.post(endpoint, userData);
      customAlert(`${newUser.role} added successfully!`);
      setShowAddForm(false);
      setNewUser({name: "", email: "", password: "", phone: "", role: "Student", uid: ""});
      setTimeout(() => window.location.reload(), 1000);
    } catch(err) {
      customAlert("Error adding user: " + err.message);
    }
  }

  return(
    <div className="card mb-4">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="card-title mb-0">Manage Users</h3>
          <button 
            className="btn btn-primary"
            onClick={()=>setShowAddForm(!showAddForm)}
          >
            {showAddForm ? "Cancel" : "Add New User"}
          </button>
        </div>

        {showAddForm && (
          <div className="card bg-light mb-4">
            <div className="card-body">
              <h5 className="mb-3">Add New User</h5>
              <form onSubmit={addUser}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input 
                      type="text"
                      className="form-control"
                      value={newUser.name}
                      onChange={e=>setNewUser({...newUser, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">User ID</label>
                    <input 
                      type="text"
                      className="form-control"
                      value={newUser.uid}
                      onChange={e=>setNewUser({...newUser, uid: e.target.value})}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input 
                      type="email"
                      className="form-control"
                      value={newUser.email}
                      onChange={e=>setNewUser({...newUser, email: e.target.value})}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input 
                      type="text"
                      className="form-control"
                      value={newUser.phone}
                      onChange={e=>setNewUser({...newUser, phone: e.target.value})}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Password</label>
                    <input 
                      type="password"
                      className="form-control"
                      value={newUser.password}
                      onChange={e=>setNewUser({...newUser, password: e.target.value})}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Role</label>
                    <select 
                      className="form-select"
                      value={newUser.role}
                      onChange={e=>setNewUser({...newUser, role: e.target.value})}
                    >
                      <option value="Student">Student</option>
                      <option value="Teacher">Teacher</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-success me-2">Add User</button>
                    <button type="button" className="btn btn-secondary" onClick={()=>setShowAddForm(false)}>
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        <h5 className="mb-3">Student Details</h5>
        <div className="table-responsive mb-4">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Action</th></tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan="5" className="text-center text-muted">No students found</td></tr>
              ) : (
                users.map(u=>(
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td>{u.role}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={()=>deleteUser(u.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <h5 className="mb-3">Teacher Details</h5>
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Action</th></tr>
            </thead>
            <tbody>
              {teacher.length === 0 ? (
                <tr><td colSpan="5" className="text-center text-muted">No teachers found</td></tr>
              ) : (
                teacher.map(t=>(
                  <tr key={t.id}>
                    <td>{t.name}</td>
                    <td>{t.email}</td>
                    <td>{t.phone}</td>
                    <td>{t.role}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={()=>deleteteacher(t.id)}>
                        Delete
                      </button>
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
export default ManageUsers;
