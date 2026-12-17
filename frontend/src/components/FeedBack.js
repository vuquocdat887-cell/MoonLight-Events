import { useState } from "react";
import { useData } from "../cotex/HookContext";
import { useAuth } from "../cotex/AuthContext";
import Meow from "../action/Meow";
import "./FeedBack.css";
import FeedbackList from "./FeedbackList";
import { putFeedback } from "../api/putApi";
import { postFeedback } from "../api/postApi";

export default function Feedback({ id }) {
  const { user } = useAuth();
  const { fetchFeedbacks } = useData();
  const [form, setForm] = useState({
    id: "",
    festivalId: "",
    content: "",
    rating: 0,
  });

  const Submit = async (e) => {
    e.preventDefault();
    if (!form.rating || !form.content) {
      alert("Nhập đầy đủ thông tin đánh giá");
      return;
    }
    if (!user) {
      alert("Đăng nhập cần bạn");
      return;
    }
    let res;
    if (form.id) {
      res = await putFeedback({
        id: form.id,
        festivalId: form.festivalId,
        rating: form.rating,
        content: form.content,
      });
    } else {
      res = await postFeedback({
        festivalId: id,
        rating: form.rating,
        content: form.content,
      });
    }

    if (res.data.success) {
      alert("đánh giá ok");
      fetchFeedbacks();
    }

    setForm({
      id: "",
      festivalId: "",
      content: "",
      rating: 0,
    });
  };

  const Update = (item) => {
    setForm({
      id: item.id ?? "",
      festivalId: item.festivalId ?? "",
      content: item.content ?? "",
      rating: item.rating ?? 0,
    });
  };
  return (
    <div className="feedback">
      <form className="feedback-form" onSubmit={Submit}>
        <h3>Đánh giá</h3>

        <Meow rating={form.rating} setForm={setForm} />

        <textarea
          placeholder="Bạn đánh giá tôi, hay để tôi đánh giá bạn?"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          required
        />

        <button type="submit">{form.id ? "Sửa" : "Đánh giá"}</button>
      </form>

      <FeedbackList id={id} openModal={Update} />
    </div>
  );
}
