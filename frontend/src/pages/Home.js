import { useRef } from "react";
import "./Home.css";
import FestivalFeatured from "../components/FestivalFeatured";
import FestivalCard from "../components/FestivalCard";
import FilterBar from "../components/FilterBar";
import CustomSwiper from "../components/CustomSwiper";
import Gallery from "../components/Gallery";
import Rating from "../components/Rating";
import useHome from "../hook/useHome";
import { Title, Br, SectionTitle } from "../components/Title";
import { TomAndJerry } from "../action/Tom&Jerry";
import { ArrowDownWideNarrow } from "lucide-react";
import { useData } from "../cotex/HookContext";
import { useOutlet } from "../cotex/OutletContext";

export default function Home() {
  const filterRef = useRef();
  const { navbarRef } = useOutlet();
  const { months, currently, upcoming } = useHome();
  const {
    festivals,
    filters,
    setFilters,
    favorites,
    fetchFavorites,
    filtered,
    featured,
  } = useData();

  const imgsrc = ["/images/img5.jpg", "/images/img2.webp"];

  const three = () => {
    if (months.length > 3) return "three";
  };
  return (
    <>
      <div className="banner">
        <CustomSwiper
          type="fade"
          slides={imgsrc.map((p) => (
            <div className="slide">
              <img src={p} alt="" />
              <div className="title">
                <div className="box-title">
                  <h4>Tìm kiếm những sự kiện văn hóa độc đáo</h4>
                  <h1>World Festivals Explorer</h1>
                  <h3>
                    Trải nghiệm sắc màu văn hóa, truyền thống và những sự kiện
                    đặc sắc toàn cầu
                  </h3>
                </div>
                <button
                  className="btn-slide"
                  onClick={() => {
                    navbarRef.current.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Khám phá <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          ))}
        />
      </div>

      <div className="body">
        <div className="filter" ref={navbarRef}>
          <div>
            <h2 style={{ color: "#60bfe4", fontSize: "35px" }}>
              <i class="fa-solid fa-arrow-down-wide-short fa-flip"></i>
              Thống kê
            </h2>
            <br />
            <FilterBar navbarRef={navbarRef} />
          </div>
          <img src="/images/background.png" />
          <button
            className="filter-btn"
            onClick={() =>
              filterRef.current.scrollIntoView({ behavior: "smooth" })
            }
          >
            Xem ngay
          </button>
        </div>
      </div>
      <Br br={12} />
      <Title
        hr="a"
        name={{
          name: "Các lễ hội nổi bật",
          namedown: "Các lễ hội nổi bật với sắc màu và truyền thống độc đáo",
          down: 2,
        }}
      />

      <section className="featured">
        <CustomSwiper
          slides={[
            <div className="featured-grid">
              {(featured.length <= 4
                ? featured.slice(0, 2)
                : featured.slice(0, 3)
              ).map((f) => (
                <FestivalFeatured key={f.id} item={f} page="img" />
              ))}
            </div>,

            featured.length > 2 && (
              <div className="featured-grid">
                {(featured.length <= 4
                  ? featured.slice(2, 6)
                  : featured.slice(3, 6)
                ).map((f) => (
                  <FestivalFeatured key={f.id} item={f} page="img" />
                ))}
              </div>
            ),
          ]}
        />
      </section>

      <Br br={1} />

      <Title />

      {!(filters.countryId || filters.religionId || filters.month) && (
        <TomAndJerry />
      )}

      <section ref={filterRef} className="filterRef">
        {(filters.countryId || filters.religionId || filters.month) && (
          <>
            <div className="body">
              <FilterBar page="sortfilter" navbarRef={navbarRef} />
            </div>

            <Br br={2} />

            <CustomSwiper
              type="fade"
              component="festivalcard"
              slides={filtered.map((f) => (
                <div className="body" key={f.id}>
                  <div className="filter-grid">
                    <FestivalCard item={f} Status="none" />
                  </div>
                </div>
              ))}
            />
          </>
        )}
        {!(filtered.length > 0) &&
          (filters.countryId || filters.religionId || filters.month) && (
            <div className="body">
              <h4>Không tìm thấy dữ liệu phù hợp</h4>
            </div>
          )}
      </section>

      {months.length === 0 && (
        <>
          <Br br={4} />
          <Title name={{ name: "Các lễ hội trong tháng", down: 4, up: 3 }} />

          <div className="empty">
            <h3>Chưa có lễ hội nào trong thời gian này</h3>

            <p>Kiểm tra các lễ hội sắp tới hoặc khám phá tất cả các sự kiện.</p>
          </div>
        </>
      )}

      {months.length !== 0 && (
        <>
          <Title hr="hr" />

          <SectionTitle
            name={{ name: "Các lễ hội trong tháng", down: 2, up: 4 }}
          />

          <CustomSwiper
            component="month"
            slides={[
              <div className="body">
                <div className={`month-grid ${three()}`}>
                  {months.slice(0, 4).map((m) => (
                    <div key={m.id}>
                      <FestivalCard item={m} />
                    </div>
                  ))}
                </div>
              </div>,
              months.slice(4, 8).length > 0 && (
                <div className="body">
                  <div className={`month-grid ${three()}`}>
                    {months.slice(4, 8).map((m) => (
                      <div key={m.id}>
                        <FestivalCard item={m} />
                      </div>
                    ))}
                  </div>
                </div>
              ),
            ]}
          />
        </>
      )}
      <Br br={3} />

      <Title
        name={{
          name: "Bộ sưu tập",
          nameup: "Thư viện ảnh",
          namedown: "Khám phá những khoảnh khắc được tuyển chọn",
          down: 1,
          up: 3,
        }}
      />

      <Gallery />

      <Title
        name={{
          name: "Đánh giá hàng đầu",
          nameup: "Top Review",
          up: 5,
        }}
        hr="hr"
      />

      <div style={{ padding: "20px 8%" }}>
        <Rating />
      </div>

      <Br br={4} />
    </>
  );
}
