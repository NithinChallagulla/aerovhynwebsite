import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="links">
          {[
            "products",
            "technology",
            "about",
            "contact",
            "solutions",
            "projects",
            "events",
            "achievements",
            "gallery",
            "careers",
          ].map((x) => (
            <Link key={x} to={"/" + x}>
              {x}
            </Link>
          ))}
        </div>
        <div className="links">
          <a href="mailto:info@aerovhyn.in">info@aerovhyn.in</a>
          <a href="tel:+919908041738">+91 99080 41738</a>
          <a href="https://www.linkedin.com/company/aerovhynpvtltd">LinkedIn</a>
          <a href="https://www.instagram.com/aerovhyn.tech">Instagram</a>
          <a href="https://www.youtube.com/@AEROVHYN">YouTube</a>
          <a href="https://x.com/aerovhyn">X</a>
          <a href="https://www.reddit.com/user/aerovhyn/">Reddit</a>
        </div>
        © {new Date().getFullYear()} Aerovhyn Private Limited · Vijayawada,
        India
      </div>
    </footer>
  );
}
