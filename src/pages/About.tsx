export default function About() {
  return (
    <div className="av">
      <section className="wrap blockAV">
        <small>About us · Vijayawada, India</small>
        <h1>Aerovhyn Private Limited</h1>
        <p>
          We develop proprietary software platforms and intelligent autonomous
          systems. Our work spans drone monitoring, computer vision and
          enterprise video infrastructure.
        </p>
        <h3>Our mission</h3>
        <p>
          Give teams on the ground a clear view of what their drones see, from
          the first live feed to the post-flight review.
        </p>
        <h3>Our vision</h3>
        <p>
          Make coordinated fleet operations practical for organizations working
          across many sites, starting with CDMP.
        </p>
      </section>
      <section className="wrap blockAV">
        <small>People</small>
        <h2>Founders and leadership</h2>
        <div className="team">
          {[
            ["nithin", "Nithin Challagulla", "Founder & Director"],
            ["harshini", "Ambati Harshini", "Director"],
            ["venkat", "Gullapalli Venkat", "Co-Founder & COO"],
            ["yatish", "M. Yatish Datta", "CTO"],
          ].map(([id, name, role]) => (
            <div key={id}>
              <img loading="lazy" src={"/founders/" + id + ".jpg"} alt={name} />
              <h3>{name}</h3>
              {role}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
