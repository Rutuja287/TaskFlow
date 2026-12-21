
import { NavLink, useNavigate } from "react-router-dom";
import {
  CheckSquare,
  LayoutDashboard,
  ListTodo,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <CheckSquare size={28} />
        <h2>TaskFlow</h2>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard">
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/tasks">
          <ListTodo size={20} />
          My Tasks
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p className="sidebar-user">{user?.name}</p>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Navbar;
