import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./SideBar.css";
import { getTotal } from "../../api/getApi";

export default function Sidebar() {
  const [total, setTotal] = useState();
  useEffect(() => {
    const total = async () => {
      const res = await getTotal();
      setTotal(res.data);
    };
    total();
  }, []);
  return (
    <>
      <div className="down-sidebar">
        <NavLink className="side-link Dashboard" to="/admin">
          A
        </NavLink>
        <NavLink className="side-link" to="/admin/festivals">
          Festivals
        </NavLink>
        <NavLink className="side-link" to="/admin/users">
          Users
        </NavLink>
        <NavLink className="side-link" to="/admin/feedbacks">
          Feedbacks
        </NavLink>
        <NavLink className="side-link" to="/admin/Country">
          Country
        </NavLink>
        <NavLink className="side-link" to="/admin/religion">
          Religion
        </NavLink>
        <NavLink className="side-link" to="/admin/categories">
          Categories
        </NavLink>
        <NavLink className="side-link" to="/admin/file&img">
          File&Img
        </NavLink>
        <NavLink className="side-link" to="/admin/faq">
          FAQ
        </NavLink>
      </div>

      <div className="left-sidebar">
        <div className="total-box">
          <div className="card-total users">
            <img
              style={{ height: "60px" }}
              src="/images/miumiu.png"
              alt="miumiu"
            />
            <div className="info">
              <h2>Thống kê</h2>
            </div>
          </div>
          {total?.map((t, index) => (
            <div className="card-total users" key={t}>
              <img src={`/images/${t[1]}.jpg`} alt={`${t[1]} total`} />

              <div className="info">
                <h2>Tổng {t[1]}</h2>
                <h3>{t[0]}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
