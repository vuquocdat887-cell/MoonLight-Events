import { useState, useMemo, useRef } from "react";
import {
  Heart,
  HeartCrack,
  BookOpen,
  ChartColumnStacked,
  SquarePen,
  Trash2,
} from "lucide-react";
import useAdmin from "../hook/useAdmin";
import { useNavigate } from "react-router-dom";
import "./FestivalCard.css";
import { useData } from "../cotex/HookContext";
import { useAuth } from "../cotex/AuthContext";
import { postfavorite } from "../api/postApi";
import { deletefavorite } from "../api/deleteApi";

export default function FestivalCard({
  item,
  Status = "month",
  page = "home",
  openModal,
}) {
  const { user } = useAuth();
  const { favorites, fetchFavorites } = useData();
  const [fakeLike, setFakeLike] = useState(false);
  const { Delete } = useAdmin();
  const navigate = useNavigate();

  const liked = favorites.some(
    (f) =>
      Number(f.userId) === Number(user?.id) &&
      Number(f.festivalId) === Number(item.id),
  );

  const getStatus = () => {
    if (new Date() < new Date(item.startDate)) return "upcoming";
    if (
      new Date() >= new Date(item.startDate) &&
      new Date() <= new Date(item.endDate)
    )
      return "currently";
    return "past";
  };

  const Like = async (e) => {
    if (!user?.id) {
      setFakeLike((prev) => !prev);
      return;
    }

    const exist = favorites.find(
      (f) =>
        Number(f.userId) === Number(user.id) &&
        Number(f.festivalId) === Number(item.id),
    );

    if (exist) {
      await deletefavorite(exist);
      fetchFavorites();
    } else {
      await postfavorite(item);
      fetchFavorites();
    }
  };
  const getComponent = () => {
    if (Status === "month") return `month ${getStatus()}`;
    if (Status === "gallery") return "gallery";
    return "";
  };

  const likeCount = useMemo(() => {
    return favorites.filter((f) => Number(f.festivalId) === Number(item.id))
      .length;
  }, [favorites, item.id]);

  const AdminActions = () => (
    <>
      <div className="Afes-btn" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => openModal(item)}>
          <SquarePen />
        </button>
        <button onClick={() => Delete(item, { page: "festival" })}>
          <Trash2 />
        </button>
      </div>
      <span>
        <i class="fa-solid fa-heart"></i>
        {likeCount}
      </span>
    </>
  );

  return (
    <>
      <div
        class={`festival-card  ${getComponent()} ${page === "admin" ? "admin" : page !== "home" ? "fes-page" : ""}`}
        onClick={() => navigate(`/festivals/${item.id}`)}
      >
        <div class="box ">
          <div class="img">
            <img src={`http://localhost${item.images[0]}`} alt={item.name} />
          </div>
          {page == "admin" && (
            <div className="mini-gallery">
              {item.images.map((img, index) => (
                <img key={index} src={`http://localhost${img}`} alt="" />
              ))}
            </div>
          )}

          {Status !== "gallery" ? (
            <>
              {Status === "none" ? (
                <div class="info">
                  <div class="info-left">
                    <h3>{item.name}</h3>
                    {page === "admin" ? (
                      AdminActions()
                    ) : (
                      <span
                        class={`like-btn ${(liked && user?.id) || fakeLike ? "active" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          Like();
                        }}
                      >
                        {liked ? <Heart /> : <HeartCrack />}
                      </span>
                    )}

                    <span>
                      <i class="fa-solid fa-earth-europe"></i>
                      {item.country}
                    </span>

                    <span>
                      <i class="fa-solid fa-mosque"></i>
                      {item.religion}
                    </span>

                    <span>
                      <i class="fa-solid fa-calendar-days"></i>
                      {new Date(item.startDate).toLocaleString("vi-VN", {
                        year: "numeric",
                        day: "2-digit",
                        month: "2-digit",
                      })}
                    </span>
                  </div>
                  {page !== "admin" && (
                    <div class="info-right">
                      <div>
                        <i class="fa-solid fa-audio-description"></i>
                        <h4>Description:</h4>
                        <p>{item.description}</p>
                      </div>

                      <div>
                        <BookOpen fill="white" color="rgb(178, 176, 176)" />
                        <h4>History</h4>
                      </div>
                      <p>{item.history}</p>
                    </div>
                  )}
                </div>
              ) : Status === "month" ? (
                <div class="info">
                  <h3>{item.name}</h3>

                  <span
                    class={`like-btn ${(liked && user?.id) || fakeLike ? "active" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      Like();
                    }}
                  >
                    {liked ? <Heart /> : <HeartCrack />}
                    {page !== "home" && likeCount}
                  </span>

                  {page === "home" ? (
                    <div class="info-left">
                      {user?.id ? (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                        >
                          <i class="fa-solid fa-heart"></i>
                          {likeCount}
                        </span>
                      ) : null}
                      <span>
                        <i class="fa-solid fa-earth-europe"></i>
                        {item.country}
                      </span>
                      <span>
                        <i class="fa-solid fa-mosque"></i>
                        {item.religion}
                      </span>
                      <span>
                        <i class="fa-solid fa-calendar-days"></i>
                        {new Date(item.startDate).toLocaleString("en-EN", {
                          month: "long",
                        })}
                      </span>
                    </div>
                  ) : (
                    <div>
                      <span>
                        <ChartColumnStacked />
                        {item.category.map((i, index) => (
                          <b key={i}>
                            {index > 0 && "&"}
                            {i}
                          </b>
                        ))}
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <></>
              )}
            </>
          ) : (
            <div class="card-content">
              <h3>{item.name}</h3>
              <span>{item.description}</span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
