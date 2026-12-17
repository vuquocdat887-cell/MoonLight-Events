import { useEffect, useState } from "react";
import { getVisitor } from "../api/getApi";
import { MapPinHouse, Users, Calendars, Clock10 } from "lucide-react";
import "./Ticker.css";

export default function Ticker() {
  const [time, setTime] = useState(new Date());
  const [location, setLocation] = useState("Đang lấy vị trí...");
  const [visitors, setVisitors] = useState(0);

  useEffect(() => {
    const Visitors = async () => {
      const res = await getVisitor();
      setVisitors(res.data.total);
    };

    Visitors();

    const visitorInterval = setInterval(() => {
      Visitors();
    }, 10000);

    const timeInterval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(visitorInterval);
      clearInterval(timeInterval);
    };

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation(
          `Lat: ${pos.coords.latitude.toFixed(2)} | Lng: ${pos.coords.longitude.toFixed(2)}`,
        );
      },
      () => {
        setLocation("Không thể lấy vị trí");
      },
    );
  }, []);

  return (
    <div className="ticker">
      <div className="ticker-content">
        <Users /> Online: {visitors} | <Calendars /> {time.toLocaleDateString()}{" "}
        | <Clock10 />
        {time.toLocaleTimeString()} | <MapPinHouse /> {location}
      </div>
    </div>
  );
}
