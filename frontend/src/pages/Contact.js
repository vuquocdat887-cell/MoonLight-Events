import { useState } from "react";
import axios from "axios";
import "./Contact.css";
import { postContact } from "../api/postApi";
export default function Contact() {
  const [Option, setOption] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    title: "",
    message: "",
    file: null,
  });

  const Submit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("option", Option);
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("title", form.title);
    data.append("message", form.message);
    if (form.file) data.append("file", form.file);

    const res = await postContact(data);

    if (res.data.success) {
      alert("Gửi thành công!");
      setOption("");
      setForm({
        name: "",
        email: "",
        title: "",
        message: "",
        file: null,
      });
    } else if (res.data.err) {
      alert("lỗi sever");
    }
  };

  return (
    <div className="contact">
      <div className="contact-heading">
        <img src="https://picsum.photos/1200/800" alt="banner" />
        <div className="contact-title">
          <h1>Chúng tôi có thể giúp gì cho bạn?</h1>
        </div>
      </div>

      <div className="contact-options">
        {[
          "Đăng kí quảng cáo trên trang",
          "Khiếu nại",
          "Chia sẻ thông tin",
          "Báo cáo lỗi hoặc vấn đề kỹ thuật",
          "Khác",
        ].map((item, index) => (
          <label key={index}>
            <input
              type="radio"
              name="option"
              value={item}
              checked={Option === item}
              onChange={() => setOption(item)}
            />
            {item}
          </label>
        ))}
      </div>

      {Option && (
        <form className="contact-form" onSubmit={Submit}>
          <h2>{Option}</h2>

          <input
            type="text"
            name="name"
            placeholder="Họ và tên"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            name="title"
            placeholder="Tiêu đề"
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
            required
          />

          <textarea
            name="message"
            placeholder="Nội dung"
            value={form.message}
            onChange={(e) =>
              setForm({
                ...form,
                message: e.target.value,
              })
            }
            required
          />
          <label className="upload-box">
            <input
              className="upload-input"
              type="file"
              name="file"
              onChange={(e) =>
                setForm({
                  ...form,
                  file: e.target.files[0],
                })
              }
            />

            <div className="upload-content">
              <i className="fa-solid fa-upload fa-beat-fade fa-2xl"></i>
              <p>Upload Image</p>
            </div>
          </label>

          <button type="submit">Gửi</button>
        </form>
      )}
    </div>
  );
}
