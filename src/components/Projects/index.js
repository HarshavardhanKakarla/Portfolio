import React, { useState } from 'react'
import {
  Container,
  Wrapper,
  Eyebrow,
  Title,
  Desc,
  CardContainer,
  ToggleButtonGroup,
  ToggleButton,
} from './ProjectsStyle'
import ProjectCard from '../Cards/ProjectCards'
import { projects } from '../../data/constants'
import Reveal from '../../utils/Reveal'

const CATEGORIES = [
  { key: 'all', label: 'All Projects' },
  { key: 'machine learning', label: 'AI / ML & Robotics' },
  { key: 'web app', label: 'Web & Mobile Apps' },
  { key: 'designs', label: 'UI/UX Designs' },
  { key: 'others', label: 'Others' },
];

const Projects = ({ openModal, setOpenModal }) => {
  const [toggle, setToggle] = useState('all');

  const filteredProjects = toggle === 'all'
    ? projects
    : projects.filter((item) => item.category === toggle);

  return (
    <Container id="projects">
      <Wrapper>
        <Eyebrow>Selected Works</Eyebrow>
        <Title>Projects</Title>
        <Desc>
          From autonomous ROS 2 robotics and production RAG systems to full-stack web &amp; mobile platforms.
        </Desc>
        <ToggleButtonGroup>
          {CATEGORIES.map((cat) => (
            <ToggleButton
              key={cat.key}
              active={toggle === cat.key}
              onClick={() => setToggle(cat.key)}
            >
              {cat.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
        <CardContainer>
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id ?? idx} delay={(idx % 3) * 80} fullWidth fullHeight>
              <ProjectCard
                project={project}
                openModal={openModal}
                setOpenModal={setOpenModal}
              />
            </Reveal>
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  )
}

export default Projects
