import { useData } from "../cotex/HookContext";
import { useAuth } from "../cotex/AuthContext";
import { putData, putStatus } from "../api/putApi";
import { postData, postFile, postFeedback } from "../api/postApi";
import { deleteData } from "../api/deleteApi";
export default function useAdmin() {
  const {
    fetchUser,
    fetchReligions,
    fetchCountries,
    fetchCategories,
    fetchFiles,
    fetchImgs,
    setFilters,
    fetchFAQ,
  } = useData();
  const { user } = useAuth();

  const resetFilters = () => {
    setFilters({
      countryId: "",
      religionId: "",
      month: "",
      sort: "all",
      search: "",
      categories: [],
    });
  };
  const Delete = async (item, form) => {
    if (!window.confirm("Bạn có chắc muốn xoá không ?")) return;

    const res = await deleteData(form, item);

    if (res.data.success) {
      form.page === "user" && fetchUser();
      form.page === "religion" && fetchReligions();
      form.page === "country" && fetchCountries();
      form.page === "category" && fetchCategories();
      form.page === "img" && fetchImgs();
      form.page === "file" && fetchFiles();
      form.page === "festival" && resetFilters();
      form.page === "faq" && fetchFAQ();

      alert("xóa thành công");
    }
  };

  const Submit = async (id, form, setOpen, resetForm) => {
    let res;

    if (form.page === "img" || form.page === "file") {
      const data = new FormData();

      if (id) data.append("id", id);
      data.append("file", form.file);
      data.append("festivalId", form.festivalId);

      if (id) {
        res = await postFile(data);

        if (res.data.success) {
          alert("sửa thành công");
        } 
      } else {
        res = await postFile(data);

        if (res.data.success) {
          alert("thêm thành công");
        }
      }

      if (res.data.err) {
        alert(res.data.err);
      }

      form.page === "img" && fetchImgs();
      form.page === "file" && fetchFiles();

      resetFilters();

      resetForm();
      setOpen(false);

      return;
    }

    if (id) {
      res = await putData(id, form);

      if (res.data.success) {
        alert("sửa thành công");
      } else alert(res.data.err);
    } else {
      if (form.page === "feedback") {
        res = await postFeedback(form);
      } else {
        res = await postData(form);
      }

      if (res.data.success) {
        alert("thêm thành công");
      }
    }
    if (res.data.success) {
      form.page === "user" && fetchUser();
      form.page === "religion" && fetchReligions();
      form.page === "country" && fetchCountries();
      form.page === "category" && fetchCategories();
      form.page === "festival" && resetFilters();
      form.page === "faq" && fetchFAQ();
    }
    resetForm();
    setOpen(false);
  };

  const Block = async (user, form) => {
    const res = await putStatus(
      {
        ...user,
        status: user.status === "block" ? "active" : "block",
      },
      form,
    );

    if (res.data.success) {
      fetchUser();
      alert("Cập nhật trạng thái thành công");
    }
  };

  return { Delete, Block, Submit };
}
