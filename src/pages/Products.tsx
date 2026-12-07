import { Spotlight, Uses, End } from "./Home";
export default function Products({ detail = false }) {
  return (
    <div className="av">
      {!detail && (
        <section className="wrap blockAV">
          <small>Product portfolio</small>
          <h1>Drone intelligence software</h1>
          <p>
            Our product development centers on CDMP, a shared workspace for
            organizations managing distributed drone fleets.
          </p>
        </section>
      )}
      <Spotlight detail={detail} />
      {detail && (
        <>
          <section className="wrap blockAV" id="features">
            <small>Operational challenge</small>
            <h2>One dashboard for distributed teams</h2>
            <p>
              When each pilot has a separate screen, coordinators must ask for
              updates just to see what another aircraft can see. CDMP is
              designed to connect each feed with its flight context so teams can
              compare views without switching systems.
            </p>
            <h3>Engineering foundation</h3>
            <p>
              Aerovhyn’s centralized command project documents live multi-drone
              video, telemetry and multi-operator access. The following CDMP
              modules are development targets. Individual release availability
              has yet to be confirmed.
            </p>
            {[
              [
                "Centralized fleet monitoring",
                "Group aircraft and check activity across sites.",
              ],
              ["Live video monitoring", "View streams from connected drones."],
              ["Telemetry and GPS", "Pair flight readings with map positions."],
              [
                "District administration",
                "Organize local teams and aircraft by district.",
              ],
              [
                "Recording and playback",
                "Retrieve a flight by time and source.",
              ],
              ["AI video analytics", "Flag segments for human review."],
              [
                "Users and roles",
                "Limit access by operational responsibility.",
              ],
              [
                "Multi-drone dashboard",
                "Compare concurrent feeds side by side.",
              ],
            ].map(([a, b]) => (
              <div className="rowAV" key={a}>
                <h3>{a}</h3>
                <p>{b}</p>
              </div>
            ))}
          </section>
          <section className="wrap blockAV">
            <small>Technical specifications · Proposed</small>
            <h2>How the platform would connect</h2>
            <p>
              Video and flight data follow separate paths. The dashboard would
              link them by aircraft and time. These are candidate technologies
              under evaluation.
            </p>
            <ol className="flow">
              {[
                "Drone cameras and telemetry",
                "Video ingestion · RTMP",
                "Media distribution · MediaMTX and HLS",
                "Application API · Python and FastAPI",
                "Flight records · PostgreSQL and video storage",
                "Optional analytics · YOLO-based vision",
                "Centralized web dashboard",
              ].map((x, i) => (
                <li key={x}>
                  <em>0{i + 1}</em> {x}
                </li>
              ))}
            </ol>
            <p>
              Docker is a candidate for packaging services. The API would
              coordinate access to streams, recordings and analysis results.
            </p>
          </section>
          <Uses />
          <section id="roadmap" className="wrap blockAV">
            <small>CDMP roadmap</small>
            <h2>Development priorities</h2>
            <h3>Current focus · Live operations</h3>
            <p>
              Bring the multi-feed monitoring and telemetry work from our
              command project into a repeatable fleet workflow.
            </p>
            <h3>Next · Administration and replay</h3>
            <p>
              Plan district access, role permissions, GPS visualization and
              recording retention together so teams can review flights securely.
            </p>
            <h3>Research · Assisted review</h3>
            <p>
              Evaluate computer vision against field footage and measure false
              alerts before introducing automated flags.
            </p>
          </section>
        </>
      )}
      <End />
    </div>
  );
}
