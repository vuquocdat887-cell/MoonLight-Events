import { useState } from "react";
import { useOutlet } from "../cotex/OutletContext";
import { useLocation } from "react-router-dom";
import "./Footer.css";
import { useData } from "../cotex/HookContext";
import { Earth } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const location = useLocation();
  const { featuredRef, monthRef, navbarRef, paths } = useOutlet();
  const { festivals, countries, religions } = useData();

  const navLinks = [
    [
      "Khám Phá",
      [
        { label: "Tất cả lễ hội", href: "/festivals" },
        { label: "Lễ hội nổi bật", ref: featuredRef },
        { label: "Lễ hội trong tháng", ref: monthRef },
        { label: "Theo quốc gia", ref: navbarRef },
        { label: "Theo tôn giáo", ref: navbarRef },
      ],
    ],
    [
      "Thông Tin",
      [
        { label: "About", href: "#" },
        { label: "FAQ", href: "#" },
        { label: "Contact", href: "#" },
        { label: "My Downloads", href: "#" },
      ],
    ],
    [
      "Tài Khoản",
      [
        { label: "Đăng ký", href: "#" },
        { label: "Đăng nhập", href: "#" },
        { label: "Lễ hội đã lưu", href: "/dowload" },
      ],
    ],
  ];

  const socialLinks = [
    {
      name: "Facebook",
      href: "/images/belt.png",
      icon: <i class="fa-brands fa-facebook"></i>,
    },
    {
      name: "Instagram",
      href: "/images/belt.png",
      icon: <i class="fa-brands fa-instagram"></i>,
    },
    {
      name: "YouTube",
      href: "/images/belt.png",

      icon: <i class="fa-brands fa-youtube"></i>,
    },
    {
      name: "TikTok",
      href: "/images/belt.png",

      icon: <i class="fa-brands fa-tiktok"></i>,
    },
  ];

  return (
    <footer
      className={`footer ${paths.some((p) => location.pathname === `/admin${p}`) ? "admin" : ""}`}
    >
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#" className="footer-logo">
            <div className="footer-icon">
              <Earth />
            </div>

            <div className="footer-text">
              <span>Lễ Hội</span>
              <span>World Festivals Explorer</span>
            </div>
          </a>

          <p className="footer-desc">
            Trải nghiệm sắc màu văn hóa, truyền thống và những sự kiện đặc sắc
            toàn cầu.
          </p>

          <div className="footer-social">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.href}
                className="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {navLinks.map(([title, links]) => (
          <div key={title} className="footer-columns">
            <h4>{title}</h4>

            <ul className="footer-list">
              {links.map((link) => (
                <li key={link.label}>
                  {link.ref ? (
                    <a
                      className="footer-link"
                      onClick={() =>
                        link.ref.current.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      {link.label}
                    </a>
                  ) : (
                    <a className="footer-link" href={link.href}>
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-stats">
        <div>
          {[
            { num: festivals.length, label: "Lễ hội" },
            { num: countries.length, label: "Quốc gia" },
            { num: religions.length, label: "Tôn giáo" },
            { num: "12", label: "Tháng" },
          ].map((s) => (
            <div key={s.label} className="footer-stat">
              <span>{s.num}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-down">
        <ul className="footer-left">
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/faq">FAQ</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
        </ul>

        <p className="footer-right">World Festivals Explorer</p>
      </div>
    </footer>
  );
}
