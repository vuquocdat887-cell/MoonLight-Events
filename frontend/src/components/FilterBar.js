import { useEffect, useState } from "react";
import { useData } from "../cotex/HookContext";
import "./FilterBar.css";

export default function FilterBar({ page = "home", navbarRef }) {
  const { filters, setFilters, countries, religions, categories } = useData();

  const filtersCategory = (id) => {
    setFilters({
      ...filters,
      categories: filters.categories.some((f) => f === id)
        ? filters.categories.filter((f) => f !== id)
        : [...filters.categories, id],
    });
  };

  const resetFilters = () => {
    setFilters({
      countryId: "",
      religionId: "",
      month: "",
      sort: "all",
      search: "",
      categories: [],
    });
  };
  return (
    <div style={{ width: "100%" }}>
      {page !== "home" && <hr />}

      <div
        className={`categories-box ${page === "festivals" ? "festivals" : page === "admin" ? "admin" : ""}`}
      >
        {(page === "festivals" || page === "admin") && (
          <div className="categories-list">
            {categories.map((c) => (
              <button
                key={c.id}
                className={`category-btn ${
                  filters.categories.some((id) => id === c.id) ? "active" : ""
                }`}
                onClick={() => filtersCategory(c.id)}
              >
                {c.name}
              </button>
            ))}

            <button className="category-btn" onClick={resetFilters}>
              <i class="fa-solid fa-arrow-down"></i>
            </button>
          </div>
        )}

        <div
          className={`filter-bar ${page === "festivals" ? "fes-filter" : page === "admin" ? "sort-page" : ""}`}
        >
          {page === "sortfilter" && (
            <>
              <div className="sort-content">
                <div>
                  <span>
                    <i
                      style={{ margin: "10px" }}
                      class="fa-solid fa-holly-berry"
                    ></i>
                    Kết quả các lễ hội
                  </span>
                </div>

                <div>
                  <label>
                    <i className="fa-solid fa-sort"></i>
                  </label>

                  <select
                    value={filters.sort}
                    onChange={(e) =>
                      setFilters({ ...filters, sort: e.target.value })
                    }
                  >
                    <option value="all">Tất cả</option>
                    <option value="now">Đang diễn ra</option>
                    <option value="new">Sắp tới</option>
                    <option value="old">Đã qua</option>
                  </select>
                  <button
                    onClick={() => {
                      resetFilters();
                      navbarRef.current.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Các lễ hội khác
                  </button>
                </div>
              </div>
            </>
          )}
          {(page === "festivals" || page === "admin") && (
            <>
              <label>
                Tìm kiếm <i class="fa-solid fa-magnifying-glass"></i>
              </label>

              <input
                type="text"
                placeholder="Tìm kiếm lễ hội..."
                value={filters.search}
                onChange={(e) =>
                  setFilters({ ...filters, search: e.target.value })
                }
              />
            </>
          )}
          {page !== "sortfilter" && (
            <>
              <div className="select-box">
                <label>
                  Quốc gia <i class="fa-solid fa-earth-europe"></i>
                </label>
                <select
                  value={filters.countryId}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      countryId: e.target.value ? Number(e.target.value) : "",
                    })
                  }
                >
                  <option value="">Quốc gia</option>
                  {countries.map((c, index) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="select-box">
                <label>
                  Tôn giáo <i class="fa-solid fa-mosque"></i>
                </label>
                <select
                  value={filters.religionId}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      religionId: e.target.value ? Number(e.target.value) : "",
                    })
                  }
                >
                  <option value="">Tôn giáo</option>
                  {religions.map((r, index) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="select-box">
                <label>
                  Tháng <i class="fa-solid fa-calendar-days"></i>
                </label>
                <select
                  value={filters.month}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      month: e.target.value ? Number(e.target.value) : "",
                    })
                  }
                >
                  <option value="">Tháng</option>
                  <option value="1">tháng 1</option>
                  <option value="2">tháng 2</option>
                  <option value="3">tháng 3</option>
                  <option value="4">tháng 4</option>
                  <option value="5">tháng 5</option>
                  <option value="6">tháng 6</option>
                  <option value="7">tháng 7</option>
                  <option value="8">tháng 8</option>
                  <option value="9">tháng 9</option>
                  <option value="10">tháng 10</option>
                  <option value="11">tháng 11</option>
                  <option value="12">tháng 12</option>
                </select>
              </div>

              {page !== "home" && (
                <div className="select-box">
                  <label>
                    trạng thái <i class="fa-solid fa-timeline"></i>
                  </label>
                  <select
                    value={filters.sort}
                    onChange={(e) =>
                      setFilters({ ...filters, sort: e.target.value })
                    }
                  >
                    <option value="all">Tất cả</option>
                    <option value="now">Đang diễn ra</option>
                    <option value="new">Sắp tới</option>
                    <option value="old">Đã qua</option>
                  </select>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {page !== "home" && (
        <>
          <hr />
          <hr />
        </>
      )}
    </div>
  );
}
