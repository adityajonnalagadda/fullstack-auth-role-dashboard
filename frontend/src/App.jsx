import { useState, useEffect } from "react";
import Login from "./Login";
import Register from "./Register";
import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";

function decodeToken(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

function isTokenExpired(token) {
  const payload = decodeToken(token);
  if (!payload?.exp) return true;
  return payload.exp < Date.now() / 1000;
}

export default function App() {
  const [token, setToken] = useState(null);
  const [page, setPage] = useState("login");

  // Restore token ONCE
  useEffect(() => {
    const stored = localStorage.getItem("token");

    if (stored && !isTokenExpired(stored)) {
      setToken(stored);
      setPage("dashboard");
    } else {
      localStorage.removeItem("token");
    }
  }, []);

  // Auto logout on expiry
  useEffect(() => {
    if (token && isTokenExpired(token)) {
      localStorage.removeItem("token");
      setToken(null);
      setPage("login");
      alert("Session expired. Please login again.");
    }
  }, [token]);

  const handleLogin = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setPage("dashboard");
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setPage("login");
  };

  if (page === "login") {
    return <Login
            onLogin={handleLogin}
            goRegister={() => setPage("register")}
          />;
  }

  if (page === "register") {
    return <Register goLogin={() => setPage("login")} />;
  }

  if (!token) return null;

  const role = decodeToken(token)?.role;

  return role === "admin" ? (
    <AdminDashboard token={token} onLogout={logout} />
  ) : (
    <UserDashboard token={token} onLogout={logout} />
  );
}
