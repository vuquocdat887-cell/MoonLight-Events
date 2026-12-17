import { useMemo, useState } from "react";
import { Globe, Search, SquarePen, Trash2 } from "lucide-react";
import { useData } from "../../cotex/HookContext";
import { SectionTitle } from "../../components/Title";
import AdminFilter from "../../components/admin/AdminFilter";
import AdminList from "../../components/admin/AdminList";
import AdminModal from "../../components/admin/AdminModal";

export default function AdminCountry() {
  const { countries } = useData();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState({});
  const [form, setForm] = useState({
    name: "",
    continent: "",
    capital: "",
    image: "",
    description: "",
    page: "country",
  });
  const [id, setId] = useState(null);

  const openModal = (item) => {
    setId(item?.id);

    setForm({
      name: item?.name || "",
      continent: item?.continent || "",
      capital: item?.capital || "",
      image: item?.image || "",
      description: item?.description || "",
      page: "country",
    });

    setOpen(true);
  };

  const resetForm = () => {
    setId(null);
    setForm({
      name: "",
      continent: "",
      capital: "",
      image: "",
      description: "",
      page: "country",
    });
  };

  const stats = useMemo(() => {
    return [
      {
        icon: <Globe />,
        value: countries.length,
        label: "Quốc gia",
      },
    ];
  }, [countries]);
  return (
    <div className="admin-country">
      <SectionTitle
        page="admin"
        openModal={openModal}
        name={{
          nameup: "country studio",
          name: "Quản lý quốc gia",
          namebtn: "Điều chỉnh quốc gia",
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
          value={countries}
          openModal={openModal}
          columns={[
            {
              th: "Id",
              td: (c) => c.id,
            },
            {
              th: "Tên quốc gia",
              td: (c) => (
                <div className="table-info">
                  <div>{c.name}</div>
                </div>
              ),
            },
            {
              th: "Mô tả",
              td: (c) => c.description,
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
          type="country"
          setOpen={setOpen}
          form={form}
          setForm={setForm}
          resetForm={resetForm}
          id={id}
          pages={[
            {
              name: "name",
              type: "text",
              placeholder: "Tên quốc gia",
            },
            {
              name: "description",
              type: "textarea",
              placeholder: "Mô tả quốc gia",
            },
          ]}
        />
      )}

      {countries.length <= 0 && (
        <div className="empty">
          <Search />
          <h3>Không tìm thấy quốc gia nào</h3>
        </div>
      )}
    </div>
  );
}
