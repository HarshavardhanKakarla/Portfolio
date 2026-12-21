import React, { useState, useMemo } from 'react'
import {
  Container,
  Wrapper,
  Eyebrow,
  Title,
  Desc,
  CardContainer,
  AnimatedCardSlot,
  ToggleButtonGroup,
  ToggleButton,
} from './ProjectsStyle'
import ProjectCard from '../Cards/ProjectCards'
import { projects } from '../../data/constants'

const CATEGORIES = [
  { key: 'all', label: 'All Projects' },
  { key: 'machine learning', label: 'AI / ML & Robotics' },
  { key: 'web app', label: 'Web & Mobile Apps' },
  { key: 'designs', label: 'UI/UX Designs' },
  { key: 'others', label: 'Others' },
];

const Projects = ({ openModal, setOpenModal }) => {
  const [toggle, setToggle] = useState('all');

  const counts = useMemo(() => {
    const map = { all: projects.length };
    projects.forEach((p) => {
      const cat = p.category || 'others';
      map[cat] = (map[cat] || 0) + 1;
    });
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (toggle === 'all') return projects;
    return projects.filter((item) => item.category === toggle);
  }, [toggle]);

  return (
    <Container id="projects">
      <Wrapper>
        <Eyebrow>Selected Works</Eyebrow>
        <Title>Projects</Title>
        <Desc>
          From autonomous ROS 2 robotics and production RAG systems to full-stack web &amp; mobile platforms.
        </Desc>
        <ToggleButtonGroup role="tablist" aria-label="Project categories">
          {CATEGORIES.map((cat) => (
            <ToggleButton
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={toggle === cat.key}
              active={toggle === cat.key}
              onClick={() => setToggle(cat.key)}
            >
              {cat.label}
              <span className="count">{counts[cat.key] || 0}</span>
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
        <CardContainer>
          {filteredProjects.map((project, idx) => (
            <AnimatedCardSlot
              key={`${toggle}-${project.title}-${idx}`}
              delay={Math.min(idx, 8) * 45}
            >
              <ProjectCard
                project={project}
                openModal={openModal}
                setOpenModal={setOpenModal}
              />
            </AnimatedCardSlot>
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  )
}

export default Projects
