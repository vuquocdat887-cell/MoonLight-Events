import "./AdminModal.css";
import useAdmin from "../../hook/useAdmin";
export default function AdminModal({
  id,
  resetForm,
  setOpen,
  form,
  setForm,
  pages,
}) {
  const { Submit } = useAdmin();

  return (
    <div className="fes-box">
      <div className="Admin-fes">
        <div className="Admin-head">
          <h2>{id ? "Sửa" : "Thêm mới"}</h2>

          <button onClick={() => setOpen(false)}>X</button>
        </div>

        {pages.map((p) => {
          if (p.show && id) return null;

          return (
            <div key={p.name}>
              {p.type === "select" && (
                <select
                  name={p.name}
                  value={form[p.name] || ""}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      [e.target.name]: e.target.value,
                    })
                  }
                >
                  {p.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.name}
                    </option>
                  ))}
                </select>
              )}

              {p.type === "textarea" && (
                <textarea
                  name={p.name}
                  value={form[p.name] || ""}
                  placeholder={p.placeholder}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      [e.target.name]: e.target.value,
                    })
                  }
                />
              )}

              {p.type === "checkbox" && (
                <>
                  <div className="checkbox">
                    <h3>Thuộc nhóm</h3>

                    {p.options.map((o) => (
                      <label key={o.value} className="checkbox-item">
                        <input
                          type="checkbox"
                          checked={(form[p.name] || []).some(
                            (f) => f === o.value,
                          )}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setForm({
                                ...form,
                                [p.name]: [...form[p.name], o.value],
                              });
                            } else {
                              setForm({
                                ...form,
                                [p.name]: form[p.name].filter(
                                  (item) => item !== o.value,
                                ),
                              });
                            }
                          }}
                        />

                        <span>{o.name}</span>
                      </label>
                    ))}
                  </div>
                </>
              )}

              {p.type !== "textarea" &&
                p.type !== "select" &&
                p.type !== "checkbox" && (
                  <>
                    {p.type === "file" && (
                      <label htmlFor="file" className="file-fes">
                        Thêm File +
                      </label>
                    )}
                    <input
                      id="file"
                      type={p.type}
                      name={p.name}
                      hidden={p.type === "file"}
                      placeholder={p.placeholder}
                      value={p.type === "file" ? undefined : form[p.name] || ""}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          [e.target.name]:
                            p.type === "file"
                              ? e.target.files[0]
                              : e.target.value,
                        })
                      }
                    />
                  </>
                )}
            </div>
          );
        })}

        <div className="Afes-actions">
          <button onClick={() => setOpen(false)}>Cancel</button>
          <button onClick={() => {Submit(id, form, setOpen, resetForm)
          }}>
            {id ? "Cập nhật" : "Thêm mới"}
          </button>
        </div>
      </div>
    </div>
  );
}
