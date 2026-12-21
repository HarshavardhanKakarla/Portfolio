import { ThemeProvider } from "styled-components";
import { useState } from "react";
import { darkTheme, lightTheme } from './utils/Themes.js'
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

const Body = styled.div`
  background-color: ${({ theme }) => theme.bg};
  background-image:
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124, 58, 237, 0.14), transparent),
    radial-gradient(ellipse 60% 40% at 85% 30%, rgba(6, 182, 212, 0.08), transparent),
    radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 32px 32px;
  width: 100%;
  overflow-x: hidden;
  position: relative;
`

const SectionBand = styled.div`
  background: linear-gradient(
    180deg,
    rgba(124, 58, 237, 0.04) 0%,
    rgba(6, 182, 212, 0.03) 50%,
    rgba(7, 9, 15, 0) 100%
  );
  border-top: 1px solid rgba(255, 255, 255, 0.04);
  width: 100%;
`

function App() {
  const [darkMode] = useState(true);
  const [openModal, setOpenModal] = useState({ state: false, project: null, certificate: null });

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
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
