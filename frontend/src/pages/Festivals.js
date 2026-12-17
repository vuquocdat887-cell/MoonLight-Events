import { useEffect, useMemo, useState } from "react";
import FestivalCard from "../components/FestivalCard";
import FilterBar from "../components/FilterBar";
import { Title, Br } from "../components/Title";
import { useData } from "../cotex/HookContext";
import "./Festivals.css";

export default function Festivals() {
  const [search, setSearch] = useState("");
  const { filtered } = useData();

  return (
    <div>
      <Title name={{ name: "Thế Giới Lễ Hội", nameup: "Bản Đồ Lễ Hội" }} />

      <div className="festival-page-container">
        <FilterBar page="festivals" />

        <Br br={3} />

        <div className="festival-grid">
          {filtered.map((item) => (
            <FestivalCard key={item.id} item={item} page="festivals" />
          ))}
        </div>

        {filtered.length === 0 && (
          <>
            <Br br={3} />

            <div className="festival-empty">
              <h2>No festivals nào được tìm thấy</h2>
            </div>
          </>
        )}
      </div>

      <Br br={3} />
    </div>
  );
}
