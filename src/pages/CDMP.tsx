import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, Radio, MapPin } from 'lucide-react';

const priorities = [
  { icon: Monitor, title: 'Fleet dashboard', text: 'See which aircraft are active across sites without asking each pilot for a separate update.' },
  { icon: Radio, title: 'Live video', text: 'Compare feeds side by side so a coordinator can follow the same event from different viewpoints.' },
  { icon: MapPin, title: 'Flight telemetry', text: 'Match video with aircraft position and flight data to understand where each view comes from.' },
];

export default function CDMP() {
  return (
    <div className="bg-gray-900 text-white">
      <Helmet>
        <title>CDMP | Centralized Drone Monitoring Portal | Aerovhyn</title>
        <meta name="description" content="Explore CDMP, Aerovhyn’s flagship platform in development for centralized drone fleet monitoring, live video and flight telemetry." />
      </Helmet>
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 lg:pt-44 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-cyan-300 font-semibold uppercase tracking-widest text-sm">Flagship product · In development</p>
          <h1 className="font-heading font-bold text-5xl md:text-7xl mt-5">CDMP</h1>
          <p className="text-2xl md:text-3xl font-heading mt-4">Centralized Drone Monitoring Portal</p>
          <p className="text-gray-300 text-lg leading-relaxed my-7">
            When pilots work from separate screens, coordinators have to piece together what each drone sees. Aerovhyn is developing CDMP to bring live video and flight data into one workspace for the entire operations team.
          </p>
          <Link to="/contact?demo=cdmp" className="inline-flex items-center gap-3 bg-cyan-700 hover:bg-cyan-600 rounded-lg px-7 py-4 font-semibold">
            Request a Demo <ArrowRight size={19} />
          </Link>
        </div>
        <figure>
          <img className="w-full rounded-2xl border border-gray-700 shadow-xl" src="/images/projects/central-drone-command.jpg" alt="Six live video panels in Aerovhyn’s centralized drone command project" />
          <figcaption className="text-sm text-gray-400 mt-4">
            Earlier project · <Link className="underline hover:text-cyan-300" to="/projects">Centralized Drone Command System</Link>
          </figcaption>
        </figure>
      </section>
      <section className="border-t border-gray-800 py-16 max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl font-heading font-bold">What we’re building</h2>
        <p className="mt-4 max-w-3xl text-gray-300 leading-relaxed">
          Our earlier command system brought multiple live streams and telemetry to a shared dashboard. That work informs three priorities for CDMP.
        </p>
        <div className="grid md:grid-cols-3 gap-6 my-10">
          {priorities.map(({icon: Icon, title, text}) => (
            <article key={title} className="rounded-2xl bg-gray-800 p-7 border border-gray-700">
              <Icon className="text-cyan-300 mb-5" size={30} />
              <h3 className="text-xl font-semibold mb-3">{title}</h3>
              <p className="text-gray-300 leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
        <h2 className="text-2xl font-heading font-bold">On the roadmap</h2>
        <p className="mt-4 max-w-3xl text-gray-300 leading-relaxed">Planned additions include district-level administration, user permissions and centralized recording and playback. We also plan to explore AI video analysis to help reviewers find relevant footage after a flight.</p>
      </section>
    </div>
  );
}
