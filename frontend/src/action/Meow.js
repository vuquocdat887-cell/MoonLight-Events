import { Cat } from "lucide-react";
import "./Action.css";

export default function Meow({ rating = 0, setForm = () => {} }) {
  return (
    <div className="meow-box">
      {[1, 2, 3, 4, 5].map((meow) => (
        <Cat
          key={meow}
          size={28}
          className={`meow ${rating >= meow ? "active" : ""}`}
          onClick={() => setForm((prev) => ({ ...prev, rating: meow }))}
        />
      ))}
    </div>
  );
}
