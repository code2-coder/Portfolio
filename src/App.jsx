import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navi from "./Components/Navi";
import Landing from "./Components/Landing";
import About from "./Components/About";
import Project from "./Components/Project";
import SkillsSection from "./Components/SkillsData";
import EducationSection from "./Components/Education";
import ContactSection from "./Components/ContactSection";
import Footer from "./Components/Footer";
import Certifications from "./Components/Certifications";
import ProjectDetails from "./Components/ProjectDetails";

const Home = () => (
  <>
    <div id="home">
      <Landing />
    </div>
    <div id="about">
      <About />
    </div>
    <div id="projects">
      <Project />
    </div>
    <div id="skills">
      <SkillsSection />
    </div>
    <div id="education">
      <EducationSection />
      <Certifications />
    </div>
    <div id="contact">
      <ContactSection />
    </div>
  </>
);

function App() {
  return (
    <Router>
      <div className="bg-white dark:bg-slate-900 transition-colors duration-300">
        <Navi />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
