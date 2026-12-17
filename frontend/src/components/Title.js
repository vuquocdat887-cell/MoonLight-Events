import { Link } from "react-router-dom";
import "./Title.css";
import { Accessibility, ChevronsRight } from "lucide-react";
import { useOutlet } from "../cotex/OutletContext";

export function Br({ br = 1 }) {
  return (
    <>
      {[...Array(br)].map((_, i) => (
        <br key={i} />
      ))}
    </>
  );
}

export const Title = ({
  name = {
    name: "",
    nameup: "",
    namedown: "",
    up: 0,
    down: 0,
  },
  hr = "",
}) => {
  const { featuredRef } = useOutlet();

  return (
    <div className="body">
      {hr && (
        <>
          <Br br={name.up} />

          <div
            className="top"
            ref={name.name === "Các lễ hội nổi bật" ? featuredRef : null}
          >
            <p className="label"> {name.nameup}</p>
            <h3 className={`mid ${name.name === "Quản " ? "topic" : ""}`}>
              {name.name}
              {name.name === "Quản " && (
                <>
                  <span>lý</span>
                  trị hệ thống
                </>
              )}
            </h3>
            <p className="desc">{name.namedown}</p>
          </div>
          <Br br={name.down} />
        </>
      )}

      {name.name !== "Quản " && (
        <div className="hr">
          <hr />
        </div>
      )}

      {!hr && (
        <>
          <Br br={name.up} />

          <div className="top">
            <p className="label"> {name.nameup}</p>
            <h3
              className={`mid ${name.name === "Thế Giới Lễ Hội" ? "heading" : ""}`}
            >
              {name.name}
            </h3>
            <p className="desc">{name.namedown}</p>
            {name.name && name.name !== "Thế Giới Lễ Hội" && (
              <Link className="link-title" to="/festivals">
                Xem tất cả lễ hội
                <ChevronsRight />
                <Accessibility />
              </Link>
            )}
          </div>

          <Br br={name.down} />
        </>
      )}
    </div>
  );
};

export const SectionTitle = ({ name, page = "home", openModal }) => {
  const { monthRef } = useOutlet();

  return (
    <div className="body" ref={monthRef}>
      <Br br={name.up} />

      {page === "home" ? (
        <div
          className={`title-box ${name.name === "Tài liệu lễ hội:" ? "download" : ""}`}
        >
          <div>
            <h4 className="section-title">{name.name}</h4>
          </div>
          {name.name !== "About chúng tôi" && (
            <Link className="link-title" to="/festivals">
              Xem tất cả lễ hội
              <ChevronsRight />
              <Accessibility />
            </Link>
          )}
        </div>
      ) : (
        <div className="topbar">
          <div>
            <span className="sub">{name.nameup}</span>

            <h2>{name.name}</h2>
          </div>

          <button className="btn-create" onClick={() => openModal()}>
            {name.namebtn}
          </button>
        </div>
      )}
      <Br br={name.down} />
    </div>
  );
};
