import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import"./Layout.css"
import { CircleFadingArrowUp } from "lucide-react";
import Ticker from "./Ticker.js";

export default function Layout() {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
        <button
          className="top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <CircleFadingArrowUp size={30} />
        </button>
      </main>
      <Ticker />
      <Footer />
    </div>
  );
}
