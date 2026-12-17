import {
  Tooltip,
  XAxis,
  YAxis,
  AreaChart,
  Area,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { useEffect, useState, useMemo } from "react";
import { getFesCountries } from "../../api/getApi";

const colors = ["#cacaaf", "#b0c1a8", "#bbb"];

export function AreaC({ data }) {
  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Area
            type="monotone"
            dataKey="tổng"
            stroke="#969090"
            fill="#284039"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarC() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fesCountry = async () => {
      const res = await getFesCountries();
      setData(res.data);
    };
    fesCountry();
  }, []);

  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="country" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Bar dataKey="tổng" fill="  #333d53" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
