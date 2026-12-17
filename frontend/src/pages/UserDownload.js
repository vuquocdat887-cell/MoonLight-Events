import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SectionTitle } from "../components/Title";
import "./UserDownload.css";
import User from "../components/User";
import { getDownloadUser } from "../api/getApi";
import { Br } from "../components/Title";

export default function Download() {
  const [files, setFiles] = useState([]);
  const [show, setShow] = useState(null);
  const navigate = useNavigate(null);

  useEffect(() => {
    const DownloadUser = async () => {
      const res = await getDownloadUser();
      setFiles(res.data);
    };
    DownloadUser();
  }, []);

  return (
    <div className="download-page">
      <User />

      <SectionTitle name={{ name: "Tài liệu lễ hội:" }} />

      <div className="download-list">
        {files?.map((f) => (
          <div className="download-card" key={f.id}>
            <img src={`http://localhost/${f.img}`} alt={f.festival} />
            <div className="download-info">
              <h3>{f.festival}</h3>

              <p>{f.description}</p>
            </div>

            <button
              className="download-btn"
              onClick={() => navigate(`/festivals/${f.id}`)}
            >
              X E M
            </button>
          </div>
        ))}
      </div>

      {files.length === 0 && (
        <>
          <Br br={3} />

          <div className="festival-empty">
            <h2>No festivals nào được tìm thấy</h2>
          </div>
        </>
      )}
    </div>
  );
}
