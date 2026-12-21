import React from 'react'
import styled from 'styled-components'
import { skills } from '../../data/constants'
import Reveal from '../../utils/Reveal'

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 72px 24px 48px;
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

export const Title = styled.h2`
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2rem, 4vw, 2.75rem);
  text-align: center;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text_primary};
`;

export const Desc = styled.p`
  font-size: 1.05rem;
  text-align: center;
  max-width: 620px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
`;

const SkillsContainer = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  margin-top: 28px;
  gap: 24px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled.div`
  background: rgba(244, 247, 252, 0.92);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(30, 58, 138, 0.12);
  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.06);
  border-radius: 18px;
  padding: 24px;
  height: 100%;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(37, 99, 235, 0.4);
    box-shadow: 0 16px 36px rgba(37, 99, 235, 0.12);
  }
`;

const SkillTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 10px;

  &::before {
    content: '';
    width: 4px;
    height: 18px;
    border-radius: 4px;
    background: linear-gradient(180deg, #2563EB, #0D9488);
  }
`;

const SkillList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const SkillItem = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: #1E293B;
  background: #E8EEF7;
  border: 1px solid rgba(30, 58, 138, 0.1);
  border-radius: 10px;
  padding: 8px 13px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(37, 99, 235, 0.1);
    border-color: rgba(37, 99, 235, 0.35);
    color: #1D4ED8;
  }
`;

const SkillImage = styled.img`
  width: 20px;
  height: 20px;
  object-fit: contain;
`;

const Skills = () => {
  return (
    <Container id="skills">
      <Wrapper>
        <Eyebrow>Tech Stack</Eyebrow>
        <Title>Skills &amp; Technologies</Title>
        <Desc>
          Core languages, frameworks, ML/CV libraries, and engineering tools I use across research and production apps.
        </Desc>
        <SkillsContainer>
          {skills.map((skill, idx) => (
            <Reveal key={idx} delay={idx * 80} fullWidth fullHeight>
              <SkillCard>
                <SkillTitle>{skill.title}</SkillTitle>
                <SkillList>
                  {skill.skills.map((item, sIdx) => (
                    <SkillItem key={sIdx}>
                      {item.image && <SkillImage src={item.image} alt={item.name} loading="lazy" />}
                      {item.name}
                    </SkillItem>
                  ))}
                </SkillList>
              </SkillCard>
            </Reveal>
          ))}
        </SkillsContainer>
      </Wrapper>
    </Container>
  )
}

export default Skills
