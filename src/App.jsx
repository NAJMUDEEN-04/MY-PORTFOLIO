import About from "./About"
import Contact from "./Contact"
import Education from "./Education"
import Experience from "./Experience"
import Home from "./Home"
import Navbar from "./Navbar"
import Projects from "./Projects"
import Skills from "./Skills"
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import BackgroundParticles from './Backgroundparticles';
import {ParticlesProvider} from '@tsparticles/react';
import {loadSlim} from '@tsparticles/slim';

const engineInit = async (engine) => {
  console.log("Initialization particle engine...")
  await loadSlim(engine);
  console.log("Particle init initialization...")
}

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
      
    });
  },[])

  return (
    <>
      <ParticlesProvider init = {engineInit}>
        <BackgroundParticles />
        <Navbar />
        <Home />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </ParticlesProvider>
    </>
  )
}

export default App
