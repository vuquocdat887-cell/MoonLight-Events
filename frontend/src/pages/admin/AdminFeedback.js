import "./AdminFeedback.css";
import { useMemo, useState } from "react";
import { useData } from "../../cotex/HookContext";
import AdminFilter from "../../components/admin/AdminFilter";
import FeedbackList from "../../components/FeedbackList";
import AdminModal from "../../components/admin/AdminModal";
import { SectionTitle } from "../../components/Title";
import { MessageSquare, Cat, Search } from "lucide-react";

export default function AdminFeedback() {
  const { feedbacks, fetchFeedbacks, festivals } = useData();
  const [id, setId] = useState(null);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState({
    rating: "",
  });
  const [form, setForm] = useState({
    page: "feedback",
    content: "",
    rating: "",
    festivalId: "",
    page: "feedback",
  });

  const openModal = (f) => {
    setId(f?.id);

    setForm({
      page: "feedback",
      content: f?.content || "",
      rating: f?.rating || "",
      festivalId: f?.festivalId || "",
      page: "feedback",
    });
    setOpen(true);
  };

  const resetForm = () => {
    setId(null);
    setForm({
      content: "",
      rating: "",
      festivalId: "",
      page: "feedback",
    });
    setOpen(false);
  };

  const stats = useMemo(
    () => [
      {
        label: "Đánh giá 1 Meow",
        value: feedbacks.filter((f) => f.rating === 1).length,
        icon: <MessageSquare />,
      },
      {
        label: "Đánh giá 5 Meow",
        value: feedbacks.filter((f) => f.rating === 5).length,
        icon: <Cat />,
      },
    ],
    [feedbacks],
  );

  return (
    <div className="AdminFeedback">
      <SectionTitle
        page="admin"
        openModal={openModal}
        name={{
          nameup: "feedback studio",
          name: "Quản lý Feedback",
          namebtn: "Điều chỉnh Feedback",
        }}
      />

      <AdminFilter
        form={form}
        filter={filter}
        setFilter={setFilter}
        stats={stats}
        pages={[
          {
            name: "rating",
            type: "select",
            options: [
              {
                name: "Đánh giá",
                value: "",
              },
              {
                name: "1 Moew",
                value: "1",
              },
              {
                name: "2 Moew",
                value: "2",
              },
              {
                name: "3 Moew",
                value: "3",
              },
              {
                name: "4 Moew",
                value: "4",
              },
              {
                name: "5 Moew",
                value: "5",
              },
            ],
          },
        ]}
      />
      <FeedbackList page="admin" openModal={openModal} />

      {open && (
        <AdminModal
          id={id}
          setOpen={setOpen}
          form={form}
          setForm={setForm}
          resetForm={resetForm}
          pages={[
            {
              name: "content",
              type: "textarea",
              placeholder: "Nội dung feedback",
            },
            {
              name: "festivalId",
              type: "select",
              options: [
                { name: "Lễ hội", value: "" },
                ...festivals.map((f) => ({
                  name: f.name,
                  value: f.id,
                })),
              ],
              show: true,
            },
            {
              name: "rating",
              type: "select",
              options: [
                {
                  name: "Chọn đánh giá",
                  value: "",
                },
                {
                  name: "1 Moew",
                  value: "1",
                },
                {
                  name: "2 Moew",
                  value: "2",
                },
                {
                  name: "3 Moew",
                  value: "3",
                },
                {
                  name: "4 Moew",
                  value: "4",
                },
                {
                  name: "5 Moew",
                  value: "5",
                },
              ],
            },
          ]}
        />
      )}

      {feedbacks.length <= 0 && (
        <div className="empty">
          <Search />
          <h3>Không tìm thấy feed nào</h3>
        </div>
      )}
    </div>
  );
}
