import { Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useLocation, Link } from "react-router-dom";
import pages from "./meta.json";
import Products from "./pages/Products";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Solutions from "./pages/Solutions";
import Technology from "./pages/Technology";
import Gallery from "./pages/Gallery";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Events from "./pages/Events";
import Projects from "./pages/Projects";
import Achievements from "./pages/Achievements";

function App() {
  const { pathname, search } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const [title, description] = pages[path as keyof typeof pages] || [
    "Page unavailable | Aerovhyn",
    "Return to Aerovhyn",
  ];
  const url = "https://aerovhyn.in" + path;
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://aerovhyn.in/flight.webp" />
      </Helmet>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/products" element={<Products />} />
          <Route path="/products/cdmp" element={<Products detail />} />
          <Route
            path="*"
            element={
              <div className="wrap blockAV">
                <h1>Page unavailable</h1>
                <Link to="/">Return home →</Link>
              </div>
            }
          />

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact key={search} />} />
          <Route path="/events" element={<Events />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/achievements" element={<Achievements />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
