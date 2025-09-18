import { useEffect } from "react";
import useNotification from "./components/NotificationContainer";
import { autoLogout } from "./utils/auth";
import "./assets/Dashboard.css";

export default function Dashboard() {
  const { addNotification, NotificationStack } = useNotification();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    addNotification("⚠️ Session expired. You have been logged out.", "error");
    setTimeout(() => {
      window.location.href = "/";
    }, 500);
  };

  useEffect(() => {
    autoLogout(handleLogout);
  }, []);

  return (
    <div className="dashboard-container">
      <header>
        <div className="logo">Dashboard</div>
        <div className="user-info">
          <div className="user-avatar">
            {localStorage.getItem("userEmail")?.charAt(0).toUpperCase()}
          </div>
          <div>{localStorage.getItem("userEmail")}</div>
        </div>
      </header>
      
      <div className="welcome-section">
        <h1>Welcome to the Dashboard!</h1>
        <p>You are now logged in. Here's an overview of your account.</p>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
      
      <div className="dashboard-grid">
        <div className="card">
          <h3>Recent Activity</h3>
          <p>You updated your profile</p>
          <p>New login from Chrome on Windows</p>
          <p>You completed task "Design Review"</p>
        </div>
        
        <div className="card">
          <h3>Quick Actions</h3>
          <p>Edit Profile</p>
          <p>Change Settings</p>
          <p>View Reports</p>
        </div>
      </div>
      
      <NotificationStack />
    </div>
  );
}