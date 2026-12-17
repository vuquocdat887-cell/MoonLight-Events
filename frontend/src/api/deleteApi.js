import axios from "axios";

export const deletefavorite = async (exist) =>
  await axios.delete(
    `http://localhost/moonlight/api/favorites/index.php?id=${exist.id}`,
  );

export const deletelikefeedback = async (exist) =>
  await axios.delete(
    `http://localhost/moonlight/api/feedbacklikes/index.php?id=${exist.id}`,
  );

export const deleteData = async (form, item) =>
  await axios.delete(
    `http://localhost/moonlight/api/admin/${form.page}.php?id=${item.id}`,
  );

export const deleteFeedback = (id) => {
  return axios.delete(`http://localhost/moonlight/api/feedbacks/index.php?id=${id}`);
};
