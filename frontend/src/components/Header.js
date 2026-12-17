import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../cotex/AuthContext";
import "./Header.css";
import Navbar from "./Navbar.js";
import { useOutlet } from "../cotex/OutletContext.js";

export default function Header() {
  const { user, logout, role } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { paths } = useOutlet();
  const handleLogout = () => {
    logout();
  };

  const visitors = localStorage.getItem("visitors") || 0;

  return (
    <header
      className={`header ${paths.some((p) => location.pathname === `/admin${p}`) ? "admin" : ""}`}
    >
      <div className="logo">
        <Link to="">
          {paths.some((p) => location.pathname === `/admin${p}`) ? (
            <img
              className="logoAdmin"
              src="/images/logoAdmin.png"
              alt="logoAdmin"
            />
          ) : (
            <img src="/images/logo.png" alt="logo" />
          )}
        </Link>
      </div>
      <Navbar />

      <div className="right-box">
        <Link to="/register" className="btn">
          Đăng ký
        </Link>

        {user ? (
          <button
            className="log-btn"
            onClick={() => {
              window.confirm("Xác nhận đăng xuất?") && handleLogout();
            }}
          >
            Đăng xuất
          </button>
        ) : (
          <Link to="/login" className="log-btn">
            Đăng nhập
          </Link>
        )}
      </div>
    </header>
  );
}
