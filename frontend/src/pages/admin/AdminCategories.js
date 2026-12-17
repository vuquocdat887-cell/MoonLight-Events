import { useMemo, useState } from "react";
import { LayoutGrid, Search, SquarePen, Trash2 } from "lucide-react";
import { useData } from "../../cotex/HookContext";
import { SectionTitle } from "../../components/Title";
import AdminFilter from "../../components/admin/AdminFilter";
import AdminModal from "../../components/admin/AdminModal";
import AdminList from "../../components/admin/AdminList";

export default function AdminCategory() {
  const { categories } = useData();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState({});
  const [id, setId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    page: "category",
  });

  const openModal = (item = null) => {
    setOpen(true);

    setId(item?.id);

    setForm({
      name: item?.name || "",
      page: "category",
    });
  };

  const resetForm = () => {
    setId(null);

    setForm({
      name: "",
      page: "category",
    });

    setOpen(false);
  };

  const stats = useMemo(() => {
    return [
      {
        icon: <LayoutGrid />,
        value: categories.length,
        label: "Danh mục",
      },
    ];
  }, [categories]);

  return (
    <div className="admin-category">
      <SectionTitle
        page="admin"
        openModal={openModal}
        name={{
          nameup: "category studio",
          name: "Quản lý danh mục",
          namebtn: "Điều chỉnh danh mục",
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
          value={categories}
          openModal={openModal}
          columns={[
            {
              th: "Id",
              td: (c) => c.id,
            },
            {
              th: "Tên danh mục",
              td: (c) => (
                <div className="table-info">
                  <div>{c.name}</div>
                </div>
              ),
            },
            {
              th: "Ngày cập nhật",
              td: (c) => c.updatedAt,
            },
          ]}
        />
      </div>

      {open && (
        <AdminModal
          type="category"
          setOpen={setOpen}
          form={form}
          setForm={setForm}
          resetForm={resetForm}
          id={id}
          pages={[
            {
              name: "name",
              type: "text",
              placeholder: "Tên danh mục",
            },
          ]}
        />
      )}

      {categories.length <= 0 && (
        <div className="empty">
          <Search />

          <h3>Không tìm thấy danh mục nào</h3>
        </div>
      )}
    </div>
  );
}
