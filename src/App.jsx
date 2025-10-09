import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Services from "./pages/Services/Services";
import Work from "./pages/Work/Work";
import About from "./pages/About/About";
import Careers from "./pages/Careers/Careers";
import Contact from "./pages/Contact/Contact";
import "./index.css";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop"

function App() {
  return (
    <Router>
      <Navbar />
      <main>
                        <ScrollToTop />

        <Routes>

          <Route path="/" element={<Home />} />
          {/* <Route path="/services" element={<Services />} /> */}

          <Route path="/services" element={<Services />}>
  <Route path="recruitment" element={<div>Recruitment Page</div>} />
  <Route path="staffing" element={<div>Staffing Page</div>} />
  <Route path="hr-consulting" element={<div>HR Consulting Page</div>} />
  <Route path="training" element={<div>Training Page</div>} />
  <Route path="career-counseling" element={<div>Career Counseling Page</div>} />
</Route>
 

          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
