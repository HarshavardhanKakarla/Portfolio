import React from 'react'
import styled from 'styled-components'
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import ExperienceCard from '../Cards/ExperienceCard';
import { experiences } from '../../data/constants';
import Reveal from '../../utils/Reveal';

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 56px 24px 80px;
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
  gap: 14px;
`;

const Eyebrow = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: ${({ theme }) => theme.accent};
`;

const Title = styled.h2`
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2rem, 4vw, 2.75rem);
  text-align: center;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text_primary};
`;

const Desc = styled.p`
  font-size: 1.05rem;
  text-align: center;
  max-width: 640px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
`;

const TimelineSection = styled.div`
  width: 100%;
  max-width: 920px;
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;

  .MuiTimelineItem-root::before {
    flex: 0;
    padding: 0;
  }
`;

const Experience = () => {
  return (
    <Container id="experience">
      <Wrapper>
        <Eyebrow>Career &amp; Research</Eyebrow>
        <Title>Experience</Title>
        <Desc>
          Research internships at IISc Bengaluru &amp; IIT Kanpur alongside full-stack engineering and UI/UX leadership.
        </Desc>
        <TimelineSection>
          <Timeline sx={{ width: '100%', padding: 0 }}>
            {experiences.map((experience, index) => (
              <TimelineItem key={experience.id ?? index}>
                <TimelineSeparator>
                  <TimelineDot
                    sx={{
                      background: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
                      boxShadow: '0 0 12px rgba(124, 58, 237, 0.7)',
                      margin: '10px 0',
                    }}
                  />
                  {index !== experiences.length - 1 && (
                    <TimelineConnector
                      sx={{ background: 'linear-gradient(180deg, rgba(124,58,237,0.7), rgba(6,182,212,0.3))' }}
                    />
                  )}
                </TimelineSeparator>
                <TimelineContent sx={{ py: '12px', px: { xs: 1.5, sm: 2.5 } }}>
                  <Reveal delay={index * 90} fullWidth>
                    <ExperienceCard experience={experience} />
                  </Reveal>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </TimelineSection>
      </Wrapper>
    </Container>
  )
}

export default Experience
