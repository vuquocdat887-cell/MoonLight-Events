import { useMemo } from "react";
import { useData } from "../cotex/HookContext";
import { useAuth } from "../cotex/AuthContext";
import MeowRating from "../action/Meow";
import useAdmin from "../hook/useAdmin";
import "./FeedbackList.css";
import { SquarePen, Trash2 } from "lucide-react";
import { deleteFeedback } from "../api/deleteApi";

export default function FeedbackList({
  openModal,
  n = 0,
  id = null,
  page = "home",
}) {
  const { feedbacks, fetchFeedbacks } = useData();
  const { user } = useAuth();
  const { Delete } = useAdmin();

  const feedback = useMemo(() => {
    return feedbacks.filter((f) => f.festivalId == id);
  }, [feedbacks, id]);

  const handleDelete = async (f) => {
    if (!window.confirm("Bạn có chắc muốn xoá?")) return;

    const res = await deleteFeedback(f.id);

    if (res.data.success) {
      alert("Đã xoá");
      fetchFeedbacks();
    } else {
      alert("Lỗi xoá");
    }
  };

  console.log(feedback);
  return (
    <div className={`table-responsive ${page === "admin" && page} table-box`}>
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Top comment</th>
            <th>Lễ hội</th>
            <th>Đánh giá</th>
            <th></th>
            <th>Người dùng</th>
            <th>Bình luận</th>
            {page === "admin" ? <th>Quản lý</th> : <th>Điều chỉnh</th>}
          </tr>
        </thead>

        <tbody>
          {(id ? feedback : feedbacks)
            ?.slice(n, id ? feedback.length : feedbacks.length)
            ?.map((f, index) => (
              <tr key={f.id}>
                <td>{index + n + 1}</td>
                <td>{f.name}</td>
                <td>
                  <MeowRating rating={f.rating} />
                </td>
                <td>
                  <img
                    src={`http://localhost${f.avatar}`}
                    alt=""
                    width="45"
                    height="45"
                    style={{ borderRadius: "45%" }}
                  />
                </td>
                <td>{f.user}</td>
                <td>{f.content}</td>
                {page === "admin" || Number(f.userId) === user?.id ? (
                  <td>
                    <div className="fb-actions">
                      <button onClick={() => openModal(f)}>
                        <SquarePen />
                      </button>
                      <button
                        onClick={() =>
                          Number(f.userId) === user?.id
                            ? handleDelete(f)
                            : Delete(f, { page: "feedback" })
                        }
                      >
                        <Trash2 />
                      </button>
                    </div>
                  </td>
                ) : (
                  <td></td>
                )}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
