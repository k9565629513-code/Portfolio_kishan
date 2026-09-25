import Navbar from "./assets/Navbar";
import Hero from "./assets/Hero";
import About from "./assets/About";
import Stats from "./assets/Stats";
import Skill from "./assets/Skill";
import Projects from "./assets/Project";
import Internship from "./assets/Internship";
import Resume from "./assets/Resume";
import Contact from "./assets/Contact";
import Footer from "./assets/Footer";
import "./App.css";

function App() {
  return (
    <>
      {/* Website Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      <About/>
      <Stats/>
      <Skill/>
      <Projects/>
      <Internship/>
      <Resume/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;