import { Link } from "react-router-dom";
import { ArrowRight, Radio, ScanEye, Layers3 } from "lucide-react";
import { Demo } from "../components/Navbar";
export function Spotlight({ detail = false }) {
  const Heading = detail ? "h1" : "h2";
  return (
    <section className="wrap blockAV split">
      <div>
        <small>Flagship product · In development</small>
        <Heading>CDMP</Heading>
        <h3>Centralized Drone Monitoring Portal</h3>
        <p>
          Aerovhyn’s enterprise fleet management and intelligence platform is
          designed to bring live video, telemetry and flight activity into one
          workspace. Recording and AI video analysis are on the roadmap.
        </p>
        {detail ? (
          <div className="links">
            <Demo />
            <a href="#features">Explore features ↓</a>
          </div>
        ) : (
          <Link className="line" to="/products/cdmp">
            Explore CDMP <ArrowRight />
          </Link>
        )}
      </div>
      <figure>
        <img
          src="/images/projects/central-drone-command.jpg"
          alt="Six camera feeds in Aerovhyn’s centralized drone command project"
        />
        <figcaption>
          Project reference · Centralized Drone Command System
        </figcaption>
      </figure>
    </section>
  );
}
export function Uses() {
  return (
    <section className="wrap blockAV">
      <small>Industry applications</small>
      <h2>Where a shared view matters</h2>
      {[
        [
          "Public safety",
          "Compare aerial views of entrances and exits during large events.",
        ],
        [
          "Police drone operations",
          "Coordinate camera coverage across teams during a search.",
        ],
        [
          "Disaster response",
          "Check which roads remain accessible after flooding.",
        ],
        [
          "Infrastructure inspection",
          "Review footage from successive sections of a power line.",
        ],
        [
          "Enterprise fleets",
          "Give regional teams a common view of flights across sites.",
        ],
      ].map(([a, b]) => (
        <div className="rowAV" key={a}>
          <h3>{a}</h3>
          <p>{b}</p>
        </div>
      ))}
    </section>
  );
}
export function End() {
  return (
    <section className="wrap blockAV">
      <small>Product demonstrations</small>
      <h2>See how CDMP could fit your fleet.</h2>
      <Demo />
    </section>
  );
}
export default function Home() {
  return (
    <div className="av">
      <section className="flight">
        <div className="wrap">
          <small>Drone intelligence & autonomous systems</small>
          <h1>
            One view of
            <br />
            your <em>entire fleet.</em>
          </h1>
          <p>
            Aerovhyn builds proprietary software for drone operations. Our
            flagship platform, CDMP, is designed to bring multiple live feeds
            into a single monitoring workspace.
          </p>
          <div className="links">
            <Link className="action" to="/products/cdmp">
              Explore CDMP <ArrowRight size={18} />
            </Link>
            <Link className="outlineAV" to="/technology">
              Our Technology
            </Link>
          </div>
        </div>
      </section>
      <div className="strip">
        <div className="wrap">
          {[Radio, Layers3, ScanEye].map((Icon, i) => (
            <div key={i}>
              <Icon />{" "}
              {
                ["Live video streaming", "Fleet monitoring", "Computer vision"][
                  i
                ]
              }
            </div>
          ))}
        </div>
      </div>
      <Spotlight />
      <section className="wrap blockAV">
        <small>Technology roadmap</small>
        <h2>From live feeds to flight history</h2>
        <p>
          Our command systems work connects live video with flight telemetry.
          For CDMP, we plan to add searchable recordings and computer vision
          tools that help teams find moments worth reviewing.
        </p>
        <Link className="line" to="/products/cdmp#roadmap">
          View roadmap →
        </Link>
      </section>
      <Uses />
      <section className="wrap blockAV">
        <small>About Aerovhyn</small>
        <h2>Engineering in Vijayawada, India</h2>
        <p>
          Aerovhyn Private Limited develops software platforms and intelligent
          autonomous systems. Our engineers work across aerial systems, video
          infrastructure and applied AI.
        </p>
        <Link className="line" to="/about">
          Meet the team →
        </Link>
      </section>
      <End />
    </div>
  );
}
