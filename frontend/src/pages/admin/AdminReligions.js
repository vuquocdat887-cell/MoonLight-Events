import { useMemo, useState } from "react";
import { BookOpen, Search, SquarePen, Trash2 } from "lucide-react";
import { useData } from "../../cotex/HookContext";
import { SectionTitle } from "../../components/Title";
import AdminList from "../../components/admin/AdminList";
import AdminFilter from "../../components/admin/AdminFilter";
import AdminModal from "../../components/admin/AdminModal";

export default function AdminReligion() {
  const { religions } = useData();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState({});
  const [id, setId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    page: "religion",
  });

  const openModal = (r) => {
    setId(r?.id);

    setForm({
      name: r?.name || "",
      description: r?.description || "",
      page: "religion",
    });
    setOpen(true);
  };

  const resetForm = () => {
    setId(null);

    setForm({
      name: "",
      description: "",
      page: "religion",
    });
    setOpen(false);
  };
  const stats = useMemo(() => {
    return [
      {
        icon: <BookOpen />,
        value: religions.length,
        label: "Tôn giáo",
      },
    ];
  }, [religions]);
  return (
    <div className="admin-religion">
      <SectionTitle
        page="admin"
        openModal={openModal}
        name={{
          nameup: "religon studio",
          name: "Quản lý tôn giáo",
          namebtn: "Điều chỉnh tôn giáo",
        }}
      />

      <AdminFilter
        filter={filter}
        setFilter={setFilter}
        stats={stats}
        form={form}
      />

      <div className="admin-table">
        <AdminList
          form={form}
          value={religions}
          openModal={openModal}
          columns={[
            {
              th: "Id",
              td: (u) => u.id,
            },
            {
              th: "Tên tôn giáo",
              td: (r) => (
                <div className="table-info">
                  <div>{r.name}</div>
                </div>
              ),
            },
            {
              th: "Mô tả",
              td: (r) => r.description,
            },
            {
              th: "Ngày cập nhật",
              td: (r) => r.updatedAt,
            },
          ]}
        />
      </div>

      {open && (
        <AdminModal
          type="religion"
          setOpen={setOpen}
          form={form}
          setForm={setForm}
          resetForm={resetForm}
          id={id}
          pages={[
            {
              name: "name",
              type: "text",
              placeholder: "Tên tôn giáo",
            },

            {
              name: "description",
              type: "textarea",
              placeholder: "Mô tả tôn giáo",
            },
          ]}
        />
      )}

      {religions.length <= 0 && (
        <div className="empty">
          <Search />

          <h3>Không tìm thấy tôn giáo nào</h3>
        </div>
      )}
    </div>
  );
}
