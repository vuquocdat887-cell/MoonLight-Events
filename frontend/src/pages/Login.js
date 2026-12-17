import { useState, useEffect } from "react";
import { useAuth } from "../cotex/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeClosed } from "lucide-react";
import "./Login.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await login(email, password);

    if (res) {
      console.log(res);
      alert(res);
    } else {
      alert("Login thành công");
      navigate("/");
    }
  };

  return (
    <form onSubmit={handleLogin} className="login-form">
      <h2>Đăng nhập</h2>

      <input
        name="email"
        type="email"
        value={email}
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <div className="pass-box">
        <input
          type={showPass ? "text" : "password"}
          value={password}
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <span onClick={() => setShowPass(!showPass)}>
          {showPass ? <EyeClosed /> : <Eye />}
        </span>
      </div>

      <button type="submit" className="login-btn">
        Login
      </button>

      <button
        type="button"
        onClick={() => navigate("/register")}
        className="reg-btn"
      >
        Đăng ký
      </button>

      <div className="log-down">
        <Link to="/">Back Home</Link>
        <Link to="/retrieve">Quên mật khẩu?</Link>
      </div>
    </form>
  );
}
