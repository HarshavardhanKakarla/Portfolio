import { ThemeProvider } from "styled-components";
import { lightTheme } from './utils/Themes.js'
import Navbar from "./components/Navbar";
import './App.css';
import { BrowserRouter as Router } from 'react-router-dom';
import HeroSection from "./components/HeroSection";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Education from "./components/Education";
import ProjectDetails from "./components/ProjectDetails";
import CertificationDetails from "./components/CertificationDetails";
import styled from "styled-components";
import Certifications from "./components/Certifications/index.js";
import { useState } from "react";

const Body = styled.div`
  background-color: ${({ theme }) => theme.bg};
  background-image:
    radial-gradient(ellipse 80% 50% at 15% -10%, rgba(79, 70, 229, 0.08), transparent),
    radial-gradient(ellipse 65% 45% at 90% 25%, rgba(14, 165, 233, 0.08), transparent),
    radial-gradient(ellipse 50% 40% at 50% 90%, rgba(217, 119, 6, 0.04), transparent),
    radial-gradient(rgba(15, 23, 42, 0.045) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 100% 100%, 30px 30px;
  width: 100%;
  overflow-x: hidden;
  position: relative;
`

const SectionBand = styled.div`
  background: linear-gradient(
    180deg,
    rgba(241, 245, 249, 0.72) 0%,
    rgba(255, 255, 255, 0.45) 50%,
    rgba(250, 249, 246, 0) 100%
  );
  border-top: 1px solid rgba(15, 23, 42, 0.06);
  width: 100%;
`

function App() {
  const [openModal, setOpenModal] = useState({ state: false, project: null, certificate: null });

  return (
    <ThemeProvider theme={lightTheme}>
      <Router>
        <Navbar />
        <Body>
          <HeroSection />
          <SectionBand>
            <Skills />
            <Experience />
          </SectionBand>
          <Projects openModal={openModal} setOpenModal={setOpenModal} />
          <SectionBand>
            <Education />
            <Certifications openModal={openModal} setOpenModal={setOpenModal} />
            <Contact />
          </SectionBand>
          <Footer />
          {openModal.state && openModal.project &&
            <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />
          }
          {openModal.state && openModal.certificate &&
            <CertificationDetails openModal={openModal} setOpenModal={setOpenModal} />
          }
        </Body>
      </Router>
    </ThemeProvider>
  );
}

export default App;
