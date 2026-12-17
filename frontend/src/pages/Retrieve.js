import { useState } from "react";
import "./Retrieve.css";
import { useNavigate, Link } from "react-router-dom";
import { postsendOtp, postResetPassword, postCheckOtp } from "../api/postApi";

export default function Retrieve() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [show, setShow] = useState({
    check: false,
    reset: false,
  });

  const SendOtp = async (e) => {
    e.preventDefault();

    const res = await postsendOtp(email);

    if (res.data.success) {
      alert("OTP đã gửi");
      setShow({ ...show, check: true });
    } else {
      alert("Email không tồn tại");
    }
    if (res.data.err) alert("Lỗi server");
  };

  const CkeckOtp = async (e) => {
    e.preventDefault();

    const res = await postCheckOtp(otp);

    if (res.data.success) {
      alert("OTP đúng");
      setShow({ ...show, reset: true });
    } else {
      alert("OTP sai");
    }
  };

  const ResetPassword = async (e) => {
    e.preventDefault();

    if (password !== confirm) {
      alert("Mật khẩu không khớp");
      return;
    }

    try {
      const res = await postResetPassword(email, password);

      if (res.data.success) {
        alert("Đổi mật khẩu thành công");
        navigate("/login");
      } else {
        alert("Thất bại");
      }
    } catch {
      alert("Lỗi server");
    }
  };

  return (
    <div className="retrieve-wrapper">
      <div className="retrieve-box">
        <h2>Quên mật khẩu</h2>

        <form onSubmit={SendOtp} className="retrieve-form">
          <input
            name="email"
            type="email"
            placeholder="Nhập email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">
            {show.check ? "Lấy lại mã OTP" : "Lấy OTP"}
          </button>
        </form>

        {show.check && !show.reset && (
          <form onSubmit={CkeckOtp} className="retrieve-form">
            <input
              type="text"
              P
              placeholder="Nhập OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button type="submit">Xác nhận OTP</button>
          </form>
        )}

        {show.reset && (
          <form onSubmit={ResetPassword} className="retrieve-form">
            <input
              type="password"
              placeholder="Mật khẩu mới"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="Xác nhận mật khẩu"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />

            <button type="submit">Đổi mật khẩu</button>
          </form>
        )}
        <div className="log-down">
          <Link to="/">Back Home</Link>
          <Link to="/login">Back đăng nhập</Link>
        </div>
      </div>
    </div>
  );
}
