export default function Careers() {
  const positions = [
    {
      id: 1,
      title: "Senior Aerospace Engineer",
      department: "Engineering",
      type: "Full-time",
      location: "Vijayawada, AP",
      experience: "5+ years",
      description:
        "Lead the design and development of next-generation UAV systems with focus on aerodynamics and structural engineering.",
      requirements: [
        "Masters in Aerospace Engineering",
        "5+ years UAV development experience",
        "Proficiency in CAD software (SolidWorks, CATIA)",
        "Knowledge of composite materials",
        "Experience with flight testing protocols",
      ],
    },
    {
      id: 2,
      title: "Embedded Systems Developer",
      department: "Technology",
      type: "Full-time",
      location: "Vijayawada, AP",
      experience: "3+ years",
      description:
        "Develop embedded software for flight controllers, sensor integration, and communication systems.",
      requirements: [
        "B.Tech in Electronics/Computer Science",
        "3+ years embedded systems experience",
        "Proficiency in C/C++ and Python",
        "Experience with ARM microcontrollers",
        "Knowledge of real-time operating systems",
      ],
    },
    {
      id: 3,
      title: "Flight Test Engineer",
      department: "Operations",
      type: "Full-time",
      location: "Vijayawada, AP",
      experience: "2+ years",
      description:
        "Plan, execute, and analyze flight tests to ensure safety and performance standards.",
      requirements: [
        "B.Tech in Aerospace/Mechanical Engineering",
        "2+ years flight testing experience",
        "Drone pilot certification (DGCA)",
        "Data analysis and reporting skills",
        "Strong attention to detail",
      ],
    },
    {
      id: 4,
      title: "Business Development Intern",
      department: "Business",
      type: "Internship",
      location: "Vijayawada, AP",
      experience: "Entry Level",
      description:
        "Support business development activities, market research, and client relationship management.",
      requirements: [
        "MBA/B.Tech student (final year)",
        "Strong communication skills",
        "Interest in aerospace industry",
        "Analytical and research capabilities",
        "Proficiency in MS Office",
      ],
    },
  ];

  return (
    <section className="av">
      <div className="wrap blockAV">
        <small>Careers</small>
        <h1>Work with Aerovhyn</h1>
        <p>
          Contact us to check current openings. Attach your résumé to the email
          and include your experience and availability.
        </p>
        {positions.map((p) => (
          <details key={p.id} className="py-6 border-t border-neutral-700">
            <summary className="cursor-pointer text-xl">{p.title}</summary>
            <p>
              {p.location} · {p.type} · {p.experience}
            </p>
            <p>{p.description}</p>
            <ul>
              {p.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <a
              className="action mt-6"
              href={
                "mailto:info@aerovhyn.in?subject=" +
                encodeURIComponent("Application - " + p.title)
              }
            >
              Apply by email ↗
            </a>
          </details>
        ))}
      </div>
    </section>
  );
}
