export default function UserDashboard({ token, onLogout }) {

  const load = async () => {
    const res = await fetch("http://127.0.0.1:8000/user/dashboard", {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert(await res.text());
  };
  return (
    <div className="dashboard">
      <h2>User Dashboard</h2>
      <p>Welcome, User</p>

      <button className="logout" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}
