import axios from "axios";
export const getAccount = async () =>
  await axios.get("http://localhost/moonlight/api/auth/saveAccount.php");

export const getFestivals = async () =>
  await axios.get("http://localhost/moonlight/api/festivals/index.php");

export const getFavorites = async () =>
  await axios.get("http://localhost/moonlight/api/favorites/index.php");

export const getUsers = async () =>
  await axios.get("http://localhost/moonlight/api/users/index.php");

export const getReligions = async () =>
  await axios.get("http://localhost/moonlight/api/religions/index.php");

export const getCountries = async () =>
  await axios.get("http://localhost/moonlight/api/countries/index.php");

export const getCategories = async () =>
  await axios.get("http://localhost/moonlight/api/categories/index.php");

export const getFeatured = async () =>
  await axios.get("http://localhost/moonlight/api/festivals/fes_favo.php");

export const getImg = async () =>
  await axios.get("http://localhost/moonlight/api/uploads/images.php");

export const getFile = async () =>
  await axios.get("http://localhost/moonlight/api/uploads/files.php");

export const getDownload = async () =>
  await axios.get("http://localhost/moonlight/api/festivals/fes_down.php");

export const getFesCountries = async () =>
  await axios.get("http://localhost/moonlight/api/festivals/fes_country.php");

export const getTotal = async () =>
  await axios.get("http://localhost/moonlight/api/admin/total.php");

export const getFeedbacksLikes = async () =>
  await axios.get("http://localhost/moonlight/api/feedbacklikes/index.php");

export const getFeedbacks = async (id) =>
  await axios.get("http://localhost/moonlight/api/feedbacks/index.php", {
    params: { id },
  });

export const getFiltered = async (f) =>
  await axios.get("http://localhost/moonlight/api/festivals/index.php", {
    params: f,
  });

export const getCheck = async () =>
  await axios.get("http://localhost/moonlight/api/admin/check_admin.php");

export const getFAQ = async () =>
  await axios.get("http://localhost/moonlight/api/admin/faq.php");

export const getAdminFilter = async (form, search, filter) =>
  await axios.get(`http://localhost/moonlight/api/admin/${form.page}.php`, {
    params: {
      search,
      ...filter,
    },
  });

export const getFestivalId = async (id) =>
  await axios.get("http://localhost/moonlight/api/festivals/index.php", {
    params: { id },
  });

export const getDownloadUser = async () =>
  await axios.get("http://localhost/moonlight/api/download/dowload_user.php");

export const getUserYears = async () =>
  await axios.get("http://localhost/moonlight/api/users/user_years.php");

export const getUserRegister = async (year) =>
  await axios.get("http://localhost/moonlight/api/users/user_register.php", {
    params: { year },
  });
export const getVisitor = async () =>
  await axios.get("http://localhost/moonlight/api/visitor/index.php");
