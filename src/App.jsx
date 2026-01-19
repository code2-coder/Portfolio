import "./App.css";
import Navi from "./Components/Navi";
import Landing from "./Components/Landing";
import About from "./Components/About";
import Project from "./Components/Project";
import SkillsSection from "./Components/SkillsData";
import EducationSection from "./Components/Education";
import ContactSection from "./Components/ContactSection";
import Footer from "./Components/Footer";
import Certifications from "./Components/Certifications";

function App() {
  return (
    <>
      <Navi />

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

      <Footer />
    </>
  );
}

export default App;
