import React from 'react'
import styled from 'styled-components'
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { education } from '../../data/constants';
import EducationCard from '../Cards/EducationCard';
import Avatar from '@mui/material/Avatar';
import Reveal from '../../utils/Reveal';

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 64px 24px 48px;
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
  max-width: 620px;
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

const Education = () => {
  return (
    <Container id="education">
      <Wrapper>
        <Eyebrow>Academic Background</Eyebrow>
        <Title>Education</Title>
        <Desc>
          Academic foundation in Mathematics, Computing Technology, Algorithms, and Artificial Intelligence.
        </Desc>
        <TimelineSection>
          <Timeline sx={{ width: '100%', padding: 0 }}>
            {education.map((edu, index) => (
              <TimelineItem key={edu.id ?? index}>
                <TimelineSeparator>
                  <TimelineDot
                    variant="outlined"
                    sx={{ borderColor: 'rgba(124, 58, 237, 0.7)', padding: '2px', background: '#0F172A' }}
                  >
                    <Avatar alt={edu.school} src={edu.img} sx={{ width: 34, height: 34 }} />
                  </TimelineDot>
                  {index !== education.length - 1 && (
                    <TimelineConnector
                      sx={{ background: 'linear-gradient(180deg, rgba(124,58,237,0.7), rgba(6,182,212,0.3))' }}
                    />
                  )}
                </TimelineSeparator>
                <TimelineContent sx={{ py: '12px', px: { xs: 1.5, sm: 2.5 } }}>
                  <Reveal delay={index * 90} fullWidth>
                    <EducationCard education={edu} />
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

export default Education;
