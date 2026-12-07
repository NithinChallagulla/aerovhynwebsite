import { End } from "./Home";
export default function Technology() {
  return (
    <div className="av">
      <section className="wrap blockAV">
        <small>Technology</small>
        <h1>Engineering for aerial operations</h1>
        <p>
          Drone intelligence starts with two questions. What can the camera see,
          and where was the aircraft when it captured that view?
        </p>
      </section>
      <section className="wrap blockAV">
        <small>Engineering experience</small>
        <h2>Video, software and vision</h2>
        <h3>Streaming infrastructure</h3>
        <p>
          Our centralized command project brings several live camera streams to
          one operator dashboard. The software pairs monitoring with telemetry
          and supports multiple operators.
        </p>
        <h3>Applied computer vision</h3>
        <p>
          Our helmet detection project uses traffic video to assess helmet use.
          Applying vision models to moving aerial cameras is a separate research
          direction for CDMP.
        </p>
      </section>
      <section className="wrap blockAV">
        <small>Research and development</small>
        <h2>Cloud-native architecture</h2>
        <p>
          Each additional aircraft adds incoming video. Each viewer adds
          playback traffic. We plan to scale media distribution independently
          from the application API, which handles enterprise users and
          permissions.
        </p>
        <p>
          Recording duration drives storage needs. A database would index
          flights while separate workers process video. Monitoring and logs
          would help engineers investigate interrupted streams and processing
          delays.
        </p>
        <h3>Autonomous systems</h3>
        <p>
          Our research explores how flight telemetry and visual cues could help
          operators prioritize aircraft that need attention while keeping flight
          decisions under human supervision.
        </p>
      </section>
      <End />
    </div>
  );
}
