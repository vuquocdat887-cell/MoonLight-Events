import { useEffect, useState, useMemo } from "react";
import AdminModal from "../../components/admin/AdminModal";
import AdminFilter from "../../components/admin/AdminFilter";
import useAdmin from "../../hook/useAdmin";
import { Br, SectionTitle } from "../../components/Title";
import FestivalFeatured from "../../components/FestivalFeatured";
import { useData } from "../../cotex/HookContext";
import { Trash2, SquarePen, Image, FileText, Search } from "lucide-react";

export default function AdminFileAndImg() {
  const { images, files, fetchFiles, festivals } = useData();
  const { Delete } = useAdmin();
  const [id, setId] = useState(null);
  const [form, setForm] = useState({
    festivalId: "",
    page: "img",
  });
  const [filter, setFilter] = useState({});
  const [open, setOpen] = useState(false);

  const openModal = (item) => {
    setId(item?.id);

    setForm({
      festivalId: item?.festivalId || "",
      page: "file",
    });
    setOpen(true);
  };

  const resetForm = () => {
    setId(null);

    setForm({
      festivalId: "",
      page: "img",
    });
    setOpen(false);
  };

  const stats = useMemo(
    () => [
      {
        icon: <Image size={20} />,
        value: images.length,
        label: "Img",
      },
      {
        icon: <FileText size={20} />,
        value: files.length,
        label: "File",
      },
    ],
    [images, files],
  );

  return (
    <div className="admin-page">
      <SectionTitle
        name={{
          name: "Quản lý lễ hội",
          nameup: "file&img studio",
          namedown: "CRUD hệ thống",
          namebtn: "Điều chỉnh File",
        }}
        page="admin"
        openModal={openModal}
      />

      <AdminFilter
        pages={[
          {
            name: "type",
            type: "select",
            options: [
              { name: "Img", value: "img" },
              { name: "File", value: "file" },
            ],
          },
        ]}
        stats={stats}
        filter={filter}
        setFilter={setFilter}
        form={form}
        setForm={setForm}
      />

      <div className="admin-list">
        {(form.page === "img" ? images : files).map((item) => (
          <div key={item.id} className="admin-row">
            <Br br={1} />

            <FestivalFeatured item={item} th="linkUrl" page={form.page} />
            <div className="table-actions">
              <button onClick={() => openModal(item)}>
                <SquarePen />
              </button>

              <button
                onClick={() => {
                  Delete(item, form);
                }}
              >
                <Trash2 />
              </button>
            </div>
            <hr />
          </div>
        ))}
      </div>

      {open && (
        <AdminModal
          setOpen={setOpen}
          form={form}
          setForm={setForm}
          id={id}
          resetForm={resetForm}
          pages={[
            { name: "file", type: "file", placeholder: "URL" },
            {
              name: "festivalId",
              type: "select",
              options: [
                { name: "Tên lễ hội", value: "" },
                ...festivals.map((f) => ({
                  name: f.name,
                  value: f.id,
                })),
              ],
            },
          ]}
        />
      )}

      {(form.page === "img" ? images : files).length <= 0 && (
        <div className="empty">
          <Search />

          <p>Không tìm thấy dữ liệu phù hợp nào</p>
        </div>
      )}
    </div>
  );
}
