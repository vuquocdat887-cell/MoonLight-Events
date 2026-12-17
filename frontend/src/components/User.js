import { useEffect, useState } from "react";
import { MailPlus, Phone, FolderPen, Transgender } from "lucide-react";
import "./User.css";
import { useData } from "../cotex/HookContext";
import { useAuth } from "../cotex/AuthContext";
import { postAvatar } from "../api/postApi";
import { putProfile } from "../api/putApi";

export default function User() {
  const { user, setUser } = useAuth();
  const [edit, setEdit] = useState(false);
  const { fetchFeedbacks } = useData();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    avatar: "",
    role: "user",
    gender: 0,
    status: "active",
  });

  const openForm = () => {
    setEdit(true);
    setForm({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      avatar: user.avatar || "",
      gender: user.gender || 0,
      role: "user",
      status: "active",
    });
  };
  const Save = async () => {
    const profileRes = await putProfile(form);

    if (!profileRes.data.success) {
      return alert(profileRes.data.err);
    }

    setUser((prev) => ({
      ...prev,
      name: form.name,
      phone: form.phone,
      gender: form.gender,
    }));

    let success = true;

    if (form.avatar && typeof form.avatar !== "string") {
      const formData = new FormData();
      formData.append("avatar", form.avatar);

      const avatarRes = await postAvatar(formData);

      if (!avatarRes.data.success) {
        success = false;
        return alert(avatarRes.data.err);
      }

      setForm((prev) => ({
        ...prev,
        avatar: avatarRes.data.avatar,
      }));

      setUser((prev) => ({
        ...prev,
        avatar: avatarRes.data.avatar,
      }));

      fetchFeedbacks();
    }

    if (success) alert("Cập nhật thành công");

    setEdit(false);
  };

  return (
    <div className="user-card">
      <img
        className="user-avatar"
        src={
          form.avatar
            ? `http://localhost/${form.avatar}`
            : user
              ? `http://localhost/${user.avatar}`
              : "/images/miumiu.png"
        }
        alt="avatar"
      />

      <div className="user-info">
        {edit ? (
          <>
            <input
              className="input"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="input"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <label className="file-btn">
              Chọn avatar +
              <input
                type="file"
                hidden
                onChange={(e) =>
                  setForm({ ...form, avatar: e.target.files[0] })
                }
              />
            </label>

            <div className="gender-box">
              <label>
                <input
                  type="radio"
                  name="gender"
                  checked={form.gender === 1}
                  onChange={() => setForm({ ...form, gender: 1 })}
                />
                Nam
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  checked={form.gender === 2}
                  onChange={() => setForm({ ...form, gender: 2 })}
                />
                Nữ
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  checked={form.gender === 0}
                  onChange={() => setForm({ ...form, gender: 0 })}
                />
                Khác
              </label>
            </div>

            <div className="">
              <button className="btn-save" onClick={Save}>
                Lưu
              </button>
              <button className="btn-quit" onClick={() => setEdit(!edit)}>
                Thoát
              </button>
            </div>
          </>
        ) : (
          <>
            <h3>
              <FolderPen />
              {user.name}
            </h3>
            <p>
              <MailPlus />
              {user.email}
            </p>
            <p>
              <Phone /> {user.phone || "Chưa có số"}
            </p>
            <p>
              <Transgender />
              {user.gender === 1 ? "Nam" : user.gender === 2 ? "Nữ" : "Khác"}
            </p>

            <button className="btn-save" onClick={() => openForm(true)}>
              Sửa
            </button>
          </>
        )}
      </div>
    </div>
  );
}
