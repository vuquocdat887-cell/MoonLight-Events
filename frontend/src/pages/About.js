import React from "react";
import "./About.css";
import { SectionTitle, Title } from "../components/Title";
import CustomSwiper from "../components/CustomSwiper";
export default function About() {
  const imgsrc = ["/images/img3.jpg", "/images/img4.webp"];

  return (
    <div className="about">
      <div className="banner">
        <CustomSwiper
          type="fade"
          slides={imgsrc.map((p) => (
            <div className="slide">
              <img src={p} alt="" />
              <div className="title">
                <div className="box-title">
                  <h1> MOONLIGHT EVENTS</h1>
                  <h3>Kết nối văn hóa - Khám phá lễ hội toàn cầu</h3>
                </div>
              </div>
            </div>
          ))}
        />
      </div>

      <div className="about-content">
        <SectionTitle name={{ name: "About chúng tôi" }} />
        <p>
          <b>MOONLIGHT EVENTS</b> là một nền tảng web cung cấp thông tin về lễ
          hội và sự kiện văn hóa trên toàn thế giới. Website giúp người dùng dễ
          dàng tìm kiếm, khám phá và theo dõi các lễ hội theo quốc gia, khu vực
          hoặc chủ đề văn hóa.
        </p>

        <p>
          Không chỉ là một trang thông tin, MOONLIGHT EVENTS còn là cầu nối giữa
          các nền văn hóa, giúp người dùng hiểu hơn về sự đa dạng và đặc sắc của
          các lễ hội truyền thống và hiện đại.
        </p>

        <h3>Chúng tôi là ai</h3>
        <p>
          MOONLIGHT EVENTS được xây dựng như một hệ thống tổng hợp dữ liệu lễ
          hội toàn cầu, kết hợp công nghệ web hiện đại để mang đến trải nghiệm
          tìm kiếm nhanh chóng, trực quan và dễ sử dụng trên mọi thiết bị.
        </p>

        <h3>Sứ mệnh</h3>
        <p>
          Lan tỏa giá trị văn hóa toàn cầu thông qua việc giới thiệu các lễ hội,
          giúp mọi người tiếp cận gần hơn với sự đa dạng văn hóa của thế giới.
        </p>

        <h3>Tầm nhìn</h3>
        <p>
          Trở thành nền tảng hàng đầu về thông tin lễ hội và sự kiện văn hóa,
          kết nối hàng triệu người dùng trên toàn cầu.
        </p>

        <h3>Chức năng chính</h3>
        <ul>
          <li>Xem danh sách lễ hội theo quốc gia</li>
          <li>Tìm kiếm và lọc sự kiện nhanh chóng</li>
          <li>Xem chi tiết từng lễ hội (thời gian, địa điểm, mô tả)</li>
          <li>Cập nhật sự kiện mới liên tục</li>
          <li>Gửi phản hồi và báo lỗi dễ dàng</li>
        </ul>

        <h3>Giá trị cốt lõi</h3>
        <ul>
          <li>Kết nối văn hóa toàn cầu</li>
          <li>Tôn trọng sự đa dạng</li>
          <li>Trải nghiệm người dùng đơn giản</li>
          <li>Thông tin chính xác và minh bạch</li>
        </ul>

        <h3>Trải nghiệm người dùng</h3>
        <p>
          Website được thiết kế tối ưu cho mọi thiết bị, từ điện thoại đến máy
          tính. Giao diện đơn giản, tốc độ nhanh, giúp người dùng dễ dàng tìm
          kiếm và khám phá thông tin lễ hội chỉ trong vài giây.
        </p>
      </div>
    </div>
  );
}
