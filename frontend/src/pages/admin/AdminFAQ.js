import { useMemo, useState } from "react";
import { BookOpen, Search } from "lucide-react";
import { useData } from "../../cotex/HookContext";
import { SectionTitle } from "../../components/Title";
import AdminList from "../../components/admin/AdminList";
import AdminFilter from "../../components/admin/AdminFilter";
import AdminModal from "../../components/admin/AdminModal";

export default function AdminFaq() {
  const { faq } = useData();

  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState({});
  const [id, setId] = useState(null);
  const [form, setForm] = useState({
    question: "",
    answer: "",
    page: "faq",
  });

  const openModal = (f) => {
    setId(f?.id);

    setForm({
      question: f?.question || "",
      answer: f?.answer || "",
      page: "faq",
    });

    setOpen(true);
  };

  const resetForm = () => {
    setId(null);

    setForm({
      question: "",
      answer: "",
      page: "faq",
    });

    setOpen(false);
  };

  const stats = useMemo(() => {
    return [
      {
        icon: <i class="fa-solid fa-circle-question"></i>,
        value: faq.length,
        label: "FAQ",
      },
    ];
  }, [faq]);

  return (
    <div className="admin-faq">
      <SectionTitle
        page="admin"
        openModal={openModal}
        name={{
          nameup: "faq studio",
          name: "Quản lý FAQ",
          namebtn: "Thêm FAQ",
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
          value={faq}
          openModal={openModal}
          columns={[
            {
              th: "Id",
              td: (f) => f.id,
            },
            {
              th: "Câu hỏi",
              td: (f) => (
                <div className="table-info">
                  <div>{f.question}</div>
                </div>
              ),
            },
            {
              th: "Câu trả lời",
              td: (f) => f.answer,
            },
            {
              th: "Ngày tạo",
              td: (f) => f.createdAt,
            },
          ]}
        />
      </div>

      {open && (
        <AdminModal
          type="faq"
          setOpen={setOpen}
          form={form}
          setForm={setForm}
          resetForm={resetForm}
          id={id}
          pages={[
            {
              name: "question",
              type: "text",
              placeholder: "Câu hỏi",
            },
            {
              name: "answer",
              type: "textarea",
              placeholder: "Câu trả lời",
            },
          ]}
        />
      )}

      {faq.length <= 0 && (
        <div className="empty">
          <Search />
          <h3>Không có FAQ nào</h3>
        </div>
      )}
    </div>
  );
}
