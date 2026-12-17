import "./FestivalDetail.css";
import { BookOpen, ArrowBigDownDash } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Feedback from "../components/FeedBack";
import { useParams } from "react-router-dom";
import { getFestivalId } from "../api/getApi";
import { postDownload } from "../api/postApi";
export default function FestivalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeFile, setActiveFile] = useState(null);
  const [item, setItem] = useState(null);
  const [show, setShow] = useState({
    country: false,
    religion: false,
    view: null,
    pdf: false,
  });

  useEffect(() => {
    const FestivalId = async () => {
      const res = await getFestivalId(id);
      setItem(res.data[0]);
    };
    FestivalId();
  }, [id]);

  if (!item) return null;
  console.log(item);
  return (
    <div className="festival-detail">
      <div className="detail-box">
        <div className="detail-img">
          <img src={`http://localhost${item.images?.[0]}`} alt={item.name} />
          <button onClick={() => navigate(-1)}>X</button>
        </div>

        <div className="detail-info">
          <h2>{item.name}</h2>

          <div>
            <p onClick={() => setShow((p) => ({ ...p, country: !p.country }))}>
              <i class="fa-solid fa-earth-europe fa-beat"></i> {item.country}
            </p>

            {show.country && <p>{item.Cdescription}</p>}
          </div>

          <div>
            <p
              onClick={() => setShow((r) => ({ ...r, religion: !r.religion }))}
            >
              <i class="fa-solid fa-mosque fa-beat"></i>
              {item.religion}
            </p>

            {show.religion && <p>{item.Rdescription}</p>}
          </div>

          <p>
            <i className="fa-solid fa-calendar-days"></i>{" "}
            {new Date(item.startDate).toLocaleDateString("vi-VN")}
          </p>

          <p>
            <i className="fa-solid fa-audio-description"></i> {item.description}
          </p>

          <p>
            <BookOpen color="#46d2e5" />
            History:
          </p>
          <p>{item.history}</p>

          <div className="custom-gallery">
            {item.images.map((i, index) => (
              <img
                key={index}
                src={`http://localhost${i}`}
                alt=""
                onClick={() =>
                  setShow((v) => ({ ...v, view: `http://localhost${i}` }))
                }
              />
            ))}
          </div>
          {item.files?.map((file, index) => (
            <div key={file.id} className="action-pdf">
              <button className="pdf-btn" onClick={() => setActiveFile(file)}>
                <i className="fa-regular fa-file-pdf"></i>
                Xem PDF: {index + 1}
              </button>

              <button
                className="pdf-btn"
                onClick={async () => {
                  await postDownload({ fileId: file.id });

                  window.open(
                    `http://localhost/moonlight/api/download_pdf/index.php?name=${file.linkUrl}`,
                  );
                }}
              >
                <ArrowBigDownDash />
                Download PDF: {index + 1}
              </button>
            </div>
          ))}
        </div>

        {show.view && (
          <div
            className="view-box"
            onClick={() => setShow((v) => ({ ...v, view: null }))}
          >
            <img
              onClick={(e) => e.stopPropagation()}
              src={show.view}
              alt="404"
            />
          </div>
        )}

        {activeFile && (
          <div className="pdf-box">
            <button className="close-btn" onClick={() => setActiveFile(null)}>
              ✕
            </button>
            <iframe
              onClick={(e) => e.stopPropagation()}
              src={`http://localhost${activeFile.linkUrl}`}
              title="PDF"
            />
          </div>
        )}
        <div className="detail-feedback">
          <Feedback id={item.id} />
        </div>
      </div>
    </div>
  );
}
