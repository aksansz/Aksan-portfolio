
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import About from "../components/About";
import Timeline from "../components/Timeline";
// import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Education from "../components/Education";
import Contact from "../components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div id="hero">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="timeline">
        <Timeline />
      </div>
      {/* <div id="projects">
        <Projects />
      </div> */}
      <div id="skills">
        <Skills />
      </div>
      <div id="education">
        <Education />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </div>
  );
};

export default Index;
