import React from 'react'
import styled from 'styled-components'

const Card = styled.div`
  width: 100%;
  border-radius: 16px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 8px 26px rgba(15, 23, 42, 0.05);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(79, 70, 229, 0.35);
    box-shadow: 0 16px 36px rgba(79, 70, 229, 0.1);
  }
`;

const Top = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
`;

const Image = styled.img`
  width: 52px;
  height: 52px;
  object-fit: cover;
  background-color: #FFFFFF;
  border-radius: 12px;
  padding: 2px;
  flex-shrink: 0;
`;

const Body = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

const Role = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.12rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const Company = styled.div`
  font-size: 0.92rem;
  font-weight: 500;
  color: ${({ theme }) => theme.accent};
`;

const DateText = styled.div`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: ${({ theme }) => theme.text_secondary};
`;

const Description = styled.p`
  font-size: 0.92rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
`;

const SkillList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
`;

const Skill = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 500;
  color: #4338CA;
  background: rgba(79, 70, 229, 0.08);
  border: 1px solid rgba(79, 70, 229, 0.18);
  padding: 3px 9px;
  border-radius: 6px;
`;

const ExperienceCard = ({ experience }) => {
  return (
    <Card>
      <Top>
        <Image src={experience.img} alt={experience.company} />
        <Body>
          <Role>{experience.role}</Role>
          <Company>{experience.company}</Company>
          <DateText>{experience.date}</DateText>
        </Body>
      </Top>
      {experience?.desc && <Description>{experience.desc}</Description>}
      {experience?.skills && (
        <SkillList>
          {experience.skills.map((skill, index) => (
            <Skill key={index}>{skill}</Skill>
          ))}
        </SkillList>
      )}
    </Card>
  )
}

export default ExperienceCard
