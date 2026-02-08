export default function AdminDashboard({ token, onLogout }) {
  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>
      <p>Welcome, Admin</p>

      <button className="logout" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}
