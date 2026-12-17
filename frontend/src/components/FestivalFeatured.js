import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./FestivalFeatured.css";
import { Br } from "./Title";
import { File } from "lucide-react";

export default function FestivalFeatured({ item, th = "name", page = "" }) {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  return (
    <div
      className={`festival-featured ${item.linkUrl ? "Aimg" : ""}`}
      onClick={() =>
        th === "name" ? navigate(`/festivals/${item.id}`) : setShow(true)
      }
    >
      {page === "img" && (
        <div className="img-box">
          <img
            src={`http://localhost${item.images?.[0] ?? item.linkUrl}`}
            alt="404"
          />
        </div>
      )}

      <div className="info">
        <h3>
          {page === "file" && <File />}
          {item[th]}
        </h3>
        {th === "name" && <p>{item.country}</p>}
      </div>

      <Br br={3} />

      {show &&
        (page === "img" ? (
          <div
            className="view-box"
            onClick={(e) => {
              e.stopPropagation();
              setShow(false);
            }}
          >
            <div className="view-content" onClick={(e) => e.stopPropagation()}>
              <img src={`http://localhost${item.linkUrl}`} alt="404" />
            </div>
          </div>
        ) : (
          <div
            className="pdf-box"
            onClick={(e) => {
              setShow(false);
            }}
          >
            <iframe src={`http://localhost/${item.linkUrl}`} title="PDF" />
          </div>
        ))}
    </div>
  );
}
