import "./NewFeedback.css";

export default function NewFeedback({ feedbacks }) {
  return (
    <div className="feedback-new">
      <div className="feedback-title">Đánh giá NEW</div>

      {feedbacks.slice(0,4).map((fb) => (
        <div key={fb.id} className="feedback-item">
          <div className="feedback-left">
            <img
              className="feedback-avatar"
              src={`http://localhost${fb.avatar}`}
              alt={fb.user}
            />

            <div className="feedback-info">
              <p className="feedback-user">{fb.user}</p>

              <span className="feedback-content">{fb.content}</span>
            </div>
          </div>

          <span className="feedback-time">
            {Math.floor((new Date() - new Date(fb.createdAt)) / 1000 / 60 / 60)}h ago
          </span>
        </div>
      ))}
    </div>
  );
}
