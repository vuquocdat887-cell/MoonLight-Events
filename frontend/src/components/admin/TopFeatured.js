import "./TopFeatured.css";
import { useNavigate } from "react-router-dom";
import { Flame } from "lucide-react";

export default function TopFeatured({ featured }) {
  const navigate = useNavigate();
  return (
    <div className="top-flex">
      <div className="top-fes">
        <h5>Top lễ hội được yêu thích</h5>
      </div>

      {featured.slice(0, 10).map((f, index) => (
        <div
          key={f.id}
          className="top-fes"
          onClick={() => navigate(`/festivals/${f.id}`)}
        >
          <div className="left">
            <span className="stt">
              {index < 9 ? `0${index + 1}` : index + 1}
            </span>

            <img
              className="img"
              src={`http://localhost${f.images}`}
              alt={f.name}
            />

            <i>{f.name}</i>
          </div>

          <div className="right">
            <span className="number">{f.Likes}</span>

            <Flame className="icon" color="rgb(162, 48, 48)" />
          </div>
        </div>
      ))}
    </div>
  );
}
