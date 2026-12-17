import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../../components/admin/SideBar";
import { getCheck } from "../../api/getApi";
import "./Admin.css";

export default function Admin() {
  const navigate = useNavigate();
  useEffect(() => {
    const check = async () => {
      const res = await getCheck();
      if (res.data.err) {
        alert("Tôi là admin, tôi không phải bạn");
        navigate("/");
      }
    };
    check();
  }, []);
  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}
