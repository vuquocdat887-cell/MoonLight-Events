import axios from "axios";

export const postRegister = async (form) =>
  await axios.post("http://localhost/moonlight/api/auth/register.php", form);

export const postLogin = async (email, password) =>
  await axios.post("http://localhost/moonlight/api/auth/login.php", {
    email,
    password,
  });

export const postLogout = async () =>
  await axios.post("http://localhost/moonlight/api/auth/logout.php");

export const postData = async (form) =>
  await axios.post(
    `http://localhost/moonlight/api/admin/${form.page}.php`,
    form,
  );

export const postfavorite = async (item) =>
  await axios.post("http://localhost/moonlight/api/favorites/index.php", {
    festivalId: item.id,
  });

export const postFeedback = async (form) =>
  await axios.post("http://localhost/moonlight/api/feedbacks/index.php", form);

export const postlikefeedback = async (item) =>
  axios.post("http://localhost/moonlight/api/feedbacklikes/index.php", {
    feedbackId: item.id,
  });

export const postAvatar = async (formData) =>
  await axios.post(
    "http://localhost/moonlight/api/uploads/upload_avatar.php",
    formData,
  );

export const postsendOtp = async (email) =>
  await axios.post(
    "http://localhost/moonlight/api/auth/retrieve/send_otp.php",
    { email },
  );

export const postFile = async (data) =>
  await axios.post(
    `http://localhost/moonlight/api/uploads/upload_fes.php`,
    data,
  );

export const postCheckOtp = async (otp) =>
  await axios.post(
    "http://localhost/moonlight/api/auth/retrieve/check_otp.php",
    { otp },
  );

export const postResetPassword = async (email, password) =>
  await axios.post(
    "http://localhost/moonlight/api/auth/retrieve/reset_pass.php",
    {
      email,
      password,
    },
  );

export const postContact = async (data) =>
  await axios.post("http://localhost/moonlight/api/contact/index.php", data);

export const postDownload = (data) =>
  axios.post("http://localhost/moonlight/api/users/download.php", data);