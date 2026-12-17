import "./AdminFilter.css";
import { useEffect, useState } from "react";
import { useData } from "../../cotex/HookContext";
import { getAdminFilter } from "../../api/getApi";

export default function AdminFilter({
  filter,
  stats = [],
  pages = [],
  setForm = () => {},
  form,
  setFilter,
}) {
  const {
    setUsers,
    setFeedbacks,
    setCountries,
    setReligions,
    setCategories,
    setFiles,
    setImages,
    setFAQ,
  } = useData();
  const [search, setSearch] = useState("");
  useEffect(() => {
    const AdminFilter = async () => {
      const res = await getAdminFilter(form, search, filter);

      form.page === "user" && setUsers(res.data);
      form.page === "feedback" && setFeedbacks(res.data);
      form.page === "country" && setCountries(res.data);
      form.page === "category" && setCategories(res.data);
      form.page === "religion" && setReligions(res.data);
      form.page === "img" && setImages(res.data);
      form.page === "file" && setFiles(res.data);
      form.page === "faq" && setFAQ(res.data);
    };
    AdminFilter();
  }, [search, filter, form.page]);

  return (
    <>
      {stats.length > 0 && (
        <div className="stats-grid">
          {stats.map((s, index) => (
            <div className="stats-card" key={index}>
              {s.icon}

              <div>
                <h2>{s.value}</h2>
                <p>{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="admin-filterbar">
        <div className="admin-search">
          <input
            type="text"
            placeholder="Tìm kiếm >>>"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="admin-filters">
          {pages.map((p) => (
            <div key={p.name}>
              {p.type === "select" && (
                <select
                  name={p.name}
                  value={filter[p.name] || ""}
                  onChange={(e) => {
                    setFilter({
                      ...filter,
                      [e.target.name]: e.target.value,
                    });
                    p.name === "type" &&
                      setForm({
                        ...form,
                        page: e.target.value,
                      });
                  }}
                >
                  {p.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
