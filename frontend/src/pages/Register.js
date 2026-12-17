import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";
import { postRegister } from "../api/postApi";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords không khớp");
      return;
    }

    const res = await postRegister(form);
    
    if (res.data.err) {
      alert(res.data.err);
    } else if (res.data.success) {
      alert("DĂng ký thành công");
      navigate("/login");
    }
  };

  return (
    <div className="register-page">
      <div className="register-box">
        <h2>Đăng ký</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={(e) => {
              setForm({
                ...form,
                name: e.target.value,
              });
            }}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => {
              setForm({
                ...form,
                email: e.target.value,
              });
            }}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => {
              setForm({
                ...form,
                password: e.target.value,
              });
            }}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={(e) => {
              setForm({
                ...form,
                confirmPassword: e.target.value,
              });
            }}
            required
          />

          <button type="submit">Đăng ký</button>
        </form>

        <div className="log-down">
          <Link to="/login">Đăng nhập</Link>
          <Link to="/">Back Home</Link>
        </div>
      </div>
    </div>
  );
}
