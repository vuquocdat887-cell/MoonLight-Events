import axios from "axios";

export const putData = async (id, form) =>
  await axios.put(`http://localhost/moonlight/api/admin/${form.page}.php`, {
    id,
    ...form,
  });

export const putStatus = async (user, form) =>
  await axios.put(
    `http://localhost/moonlight/api/admin/${form.page}.php`,
    user,
  );

export const putProfile = async (form) =>
  await axios.put("http://localhost/moonlight/api/users/index.php", form);

export const putFeedback = (data) => {
  return axios.put("http://localhost/moonlight/api/feedbacks/index.php", data);
};
