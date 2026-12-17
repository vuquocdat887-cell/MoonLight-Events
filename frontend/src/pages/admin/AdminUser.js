import { useState, useMemo, useEffect } from "react";
import { SectionTitle } from "../../components/Title";
import { Search, Shield, User, Ban } from "lucide-react";
import AdminModal from "../../components/admin/AdminModal";
import AdminFilter from "../../components/admin/AdminFilter";
import AdminList from "../../components/admin/AdminList";
import useAdmin from "../../hook/useAdmin";
import { useData } from "../../cotex/HookContext";

export default function AdminUser() {
  const { users } = useData();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState({
    role: "",
    status: "",
  });
  const [id, setId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    avatar: "",
    role: "user",
    gender: 0,
    status: "active",
    page: "user",
  });

  const openModal = (user) => {
    setId(user?.id);
    console.log(user);
    setForm({
      id: user?.id || "",
      name: user?.name || "",
      email: user?.email || "",
      password: "",
      gender: user?.gender ?? 0,
      phone: user?.phone || "",
      avatar: user?.avatar || "",
      role: user?.role || "user",
      status: user?.status || "active",
      page: "user",
    });

    setOpen(true);
  };

  const resetForm = () => {
    setId(null);

    setForm({
      name: "",
      email: "",
      password: "",
      phone: "",
      avatar: "",
      gender: 0,
      role: "user",
      status: "active",
      page: "user",
    });
  };

  const stats = useMemo(
    () => [
      {
        icon: <User size={20} />,
        value: users.filter((u) => u.role === "user").length,
        label: "Users",
      },
      {
        icon: <Shield size={20} />,
        value: users.filter((u) => u.role === "admin").length,
        label: "Admins",
      },
      {
        icon: <Ban size={20} />,
        value: users.filter((u) => u.status === "block").length,
        label: "Block",
      },
    ],
    [users],
  );
  
  return (
    <>
      <div className="admin-users">
        <SectionTitle
          page="admin"
          name={{
            name: "Không gian người dùng",
            nameup: "User Studio",
            namebtn: "Điều chỉnh người dùng",
          }}
          openModal={openModal}
        />
        <AdminFilter
          stats={stats}
          filter={filter}
          setFilter={setFilter}
          form={form}
          pages={[
            {
              name: "role",
              type: "select",
              options: [
                { name: "Vai trò", value: "" },
                { name: "User", value: "user" },
                { name: "Admin", value: "admin" },
              ],
            },
            {
              name: "status",
              type: "select",
              options: [
                { name: "Trạng thái", value: "" },
                { name: "Active", value: "active" },
                { name: "Block", value: "block" },
              ],
            },
          ]}
        />
        <div className="admin-table">
          <AdminList
            form={form}
            value={users}
            openModal={openModal}
            columns={[
              {
                th: "Id",
                td: (u) => u.id,
              },
              {
                th: "Tên",
                td: (u) => (
                  <div className="table-info">
                    <img src={`http://localhost${u.avatar}`} />
                    <div>{u.name}</div>
                  </div>
                ),
              },
              {
                th: "Email",
                td: (u) => u.email,
              },
              {
                th: "Điện thoại",
                td: (u) => u.phone,
              },
              {
                th: "Vai trò",
                td: (u) => <span>{u.role}</span>,
              },
              {
                th: "Trạng thái",
                td: (u) => u.status,
              },
              {
                th: "Ngày cập nhật",
                td: (u) => u.createdAt,
              },
            ]}
          />
        </div>
      </div>

      {open && (
        <AdminModal
          id={id}
          open={open}
          setOpen={setOpen}
          form={form}
          resetForm={resetForm}
          setForm={setForm}
          pages={[
            { name: "name", type: "text", placeholder: "Tên" },
            { name: "email", type: "email", placeholder: "Email" },
            {
              name: "password",
              type: "password",
              show: true,
              placeholder: "Mật khẩu",
            },
            { name: "phone", type: "text", placeholder: "SĐT" },
            { name: "avatar", type: "text", placeholder: "Avatar URL" },
            {
              name: "gender",
              type: "select",
              options: [
                { name: "Gới tính", value: "" },
                { name: "Khạc", value: 0 },
                { name: "Nam", value: 1 },
                { name: "Nữ", value: 2 },
              ],
            },
            {
              name: "role",
              type: "select",
              options: [
                { name: "Vai trò", value: "" },
                { name: "User", value: "user" },
                { name: "Admin", value: "admin" },
              ],
            },
            {
              name: "status",
              type: "select",
              options: [
                { name: "Trạng thái", value: "" },
                { name: "Active", value: "active" },
                { name: "Block", value: "block" },
              ],
            },
          ]}
        />
      )}

      {users.length <= 0 && (
        <div className="empty">
          <Search />
          <h3>Không tìm thấy người dùng nào</h3>
        </div>
      )}
    </>
  );
}
