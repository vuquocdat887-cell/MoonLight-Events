import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import "./FAQ.css";
import { useData } from "../cotex/HookContext";
import AdminFilter from "../components/admin/AdminFilter";
import { Title } from "../components/Title";
import CustomSwiper from "../components/CustomSwiper";

export default function FAQ() {
  const { faq } = useData();
  const [open, setOpen] = useState(null);
  const [filter, setFilter] = useState({});
  const [form, setForm] = useState({ question: "", answer: "", page: "faq" });
  const imgsrc = ["/images/img1.webp", "/images/img7.webp"];

  return (
    <div className="faq-page">
      <div className="banner">
        <CustomSwiper
          type="fade"
          slides={imgsrc.map((p) => (
            <div className="slide">
              <img src={p} alt="" />
              <div className="title">
                <div className="box-title">
                  <h1> F.A</h1>
                  <h3>Q</h3>
                </div>
              </div>
            </div>
          ))}
        />
      </div>
      <Title
        name={{
          name: "FAQ",
          namedown: "một vạn câu hỏi vì sao",
          nameup: "F.A.Q",
        }}
        hr="hr"
      />
      <div className="faq-list ">
        <span>
          <Search size={20} /> Tìm câu để ?
        </span>
        <AdminFilter filter={filter} setFilter={setFilter} form={form} />
        {faq.map((f) => (
          <div key={f.id} className={`faq-item ${open === f.id ? "open" : ""}`}>
            <div
              className="faq-question"
              onClick={() => setOpen(open === f.id ? null : f.id)}
            >
              <h3>{f.question}</h3>
              <ChevronDown size={18} />
            </div>

            {open === f.id && (
              <div className="faq-answer">
                <p>{f.answer}</p>
              </div>
            )}
          </div>
        ))}

        {faq.length === 0 && (
          <div className="faq-empty">Không tìm thấy FAQ</div>
        )}
      </div>
      <Title hr="hr" />
    </div>
  );
}
