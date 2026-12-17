import React from "react";
import { AreaC, BarC } from "../../components/admin/Chart";
import "./AdminDashboard.css";
import { useEffect, useState } from "react";
import { useData } from "../../cotex/HookContext";
import { Title } from "../../components/Title";
import { getUserRegister, getUserYears } from "../../api/getApi";
import Download from "../../components/admin/Download";
import TopFeatured from "../../components/admin/TopFeatured";
import NewFeedback from "../../components/admin/NewFeedback";

function AdminDashboard() {
  const { feedbacks, featured, download } = useData();

  const [data, setData] = useState([]);
  const [years, setYears] = useState([]);
  const [year, setYear] = useState(() => {
    new Date().getFullYear();
  });

  useEffect(() => {
    const userYears = async () => {
      const res = await getUserYears();

      setYears(res.data);
    };
    userYears();
  }, []);

  useEffect(() => {
    const userRegister = async () => {
      const res = await getUserRegister(year);

      setData(res.data);
    };
    userRegister();
  }, [year]);

  return (
    <div className="Dashboard">
      <Title name={{ name: "Quản " }} hr="hr" />
      <div className="chart-grid">
        <div className="chart-top">
          <div className="user-register-box">
            <div className="user-register">
              <h2>Đăng ký mới</h2>

              <div>
                <label>Năm:</label>

                <select
                  className="filter-year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                >
                  {years?.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <AreaC key={year} data={data} />

          <Download download={download} />
        </div>

        <div className="total-fes">
          <hr />

          <TopFeatured featured={featured} />
        </div>

        <div className="fes-country">
          <BarC />

          <h2>Lễ hội theo quốc gia</h2>

          <hr />
        </div>

        <NewFeedback feedbacks={feedbacks} />
      </div>
    </div>
  );
}

export default AdminDashboard;
