import { useState } from "react";
import FilterBar from "../../components/FilterBar";
import { SectionTitle, Br } from "../../components/Title";
import FestivalCard from "../../components/FestivalCard";
import useAdmin from "../../hook/useAdmin";
import AdminModal from "../../components/admin/AdminModal";
import { useData } from "../../cotex/HookContext";
import { Search } from "lucide-react";

export default function AdminFestival() {
  const { filtered, countries, religions, categories } = useData();
  const [open, setOpen] = useState(false);
  const [id, setId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    countryId: "",
    religionId: "",
    startDate: "",
    endDate: "",
    history: "",
    categories: [],
    page: "festival",
  });

  const openModal = (item) => {
    setId(item?.id);
    console.log(item);
    setForm({
      name: item?.name || "",
      description: item?.description || "",
      countryId: item?.countryId || "",
      religionId: item?.religionId || "",
      startDate: item?.startDate || "",
      endDate: item?.endDate || "",
      history: item?.history || "",
      categories: [],
      page: "festival",
    });
    console.log(item);
    setOpen(true);
  };

  const resetForm = () => {
    setId(null);

    setForm({
      name: "",
      description: "",
      countryId: "",
      religionId: "",
      startDate: "",
      endDate: "",
      history: "",
      categories: [],
      page: "festival",
    });
  };

  return (
    <div className="festival-page">
      <SectionTitle
        page="admin"
        name={{
          name: "Không gian lễ hội",
          nameup: "Festival Studio",
          namebtn: "Điều chỉnh lễ hội",
        }}
        openModal={openModal}
      />

      <FilterBar page="admin" />
      <Br br={1} />

      <div className="Afes-grid">
        {filtered?.map((item) => (
          <div className="Afes-row" key={item.id}>
            <FestivalCard
              item={item}
              page="admin"
              Status="none"
              openModal={openModal}
            />
          </div>
        ))}
      </div>

      {open && (
        <AdminModal
          id={id}
          resetForm={resetForm}
          form={form}
          setOpen={setOpen}
          setForm={setForm}
          pages={[
            { name: "name", type: "text", placeholder: "Tên" },
            {
              name: "countryId",
              type: "select",
              options: [
                { name: "Quốc gia", value: "" },
                ...countries.map((c) => ({
                  name: c.name,
                  value: c.id,
                })),
              ],
            },
            {
              name: "religionId",
              type: "select",
              options: [
                { name: "Tôn giáo", value: "" },
                ...religions.map((r) => ({
                  name: r.name,
                  value: r.id,
                })),
              ],
            },
            { name: "startDate", type: "date" },
            { name: "endDate", type: "date" },
            {
              name: "categories",
              type: "checkbox",
              options: categories.map((item) => ({
                name: item.name,
                value: item.id,
              })),
            },
            { name: "description", type: "textarea", placeholder: "Mô tả" },
            { name: "history", type: "textarea", placeholder: "Lịch sử" },
          ]}
        />
      )}

      {filtered.length <= 0 && (
        <div className="empty">
          <Search />
          <h3>Không tìm thấy fes nào</h3>
        </div>
      )}
    </div>
  );
}
