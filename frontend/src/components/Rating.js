import "./Rating.css";
import { useEffect, useMemo, useState } from "react";
import { useData } from "../cotex/HookContext";
import { useAuth } from "../cotex/AuthContext";
import FeedbackList from "./FeedbackList";
import MeowRating from "../action/Meow";
import { postlikefeedback } from "../api/postApi";
import { deletelikefeedback } from "../api/deleteApi";

export default function Rating() {
  const { feedbacks, festivals, feedbacksLikes, fetchFeedbacksLikes } =
    useData();
  const { user } = useAuth();

  const toggleLikefeedback = async (index) => {
    const exist = feedbacksLikes.find(
      (fl) =>
        Number(fl.feedbacksId) === Number(feedbacks[index]?.id) &&
        Number(fl.userId) === Number(user?.id),
    );

    if (!exist) {
      await postlikefeedback(feedbacks[index]);
      fetchFeedbacksLikes();
    } else {
      await deletelikefeedback(exist);
      fetchFeedbacksLikes();
    }
  };
  const layouts = ["rating-mid", "rating-left", "rating-right"];

  return (
    <>
      {" "}
      <div className="rating-box">
        {layouts.map((p, index) =>
          feedbacks[index] ? (
            <div className={`top-rating ${p}`}>
              <div className="rating-head">
                <img
                  src={`http://localhost${feedbacks[index].avatar}`}
                  alt={feedbacks[index].user}
                  className="avatar"
                />

                <div className="rating-info">
                  <h4>{feedbacks[index].user}</h4>
                  <span>Top Reviewer :{feedbacks[index].createdAt}</span>
                </div>

                <div className="badge">
                  <i class="fa-solid fa-crown"></i>
                  Top comment:{index + 1}
                </div>
              </div>

              <p className="rating-text">{feedbacks[index].content}</p>

              <div className="rating-footer">
                <span onClick={() => toggleLikefeedback(index)}>
                  <i class="fa-solid fa-heart"></i>
                  {
                    feedbacksLikes.filter(
                      (fl) =>
                        Number(fl.feedbacksId) === Number(feedbacks[index].id),
                    ).length
                  }
                  {feedbacksLikes.some(
                    (fl) =>
                      Number(fl.feedbacksId) === Number(feedbacks[index].id) &&
                      Number(fl.userId) === Number(user?.id),
                  ) && (
                    <img
                      src={`http://localhost${user?.avatar}`}
                      alt={user?.name}
                      className="avatar like"
                    />
                  )}
                </span>
              </div>

              <div className="fes-rating">
                <img
                  src={`http://localhost${feedbacks[index].images?.[index]}`}
                  alt={feedbacks[index].name}
                  className="avatar"
                />
                <div className="rating-info">
                  <h4>{feedbacks[index].name}</h4>
                  <span>{feedbacks[index].description}</span>
                </div>
                <MeowRating rating={feedbacks[index].rating} />
              </div>
            </div>
          ) : null,
        )}
      </div>
      <FeedbackList n={3} />
    </>
  );
}
