import React from 'react'
import styled from 'styled-components'

const Card = styled.div`
  width: 100%;
  border-radius: 16px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: rgba(244, 247, 252, 0.92);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(30, 58, 138, 0.12);
  box-shadow: 0 8px 26px rgba(15, 23, 42, 0.06);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(37, 99, 235, 0.4);
    box-shadow: 0 16px 36px rgba(37, 99, 235, 0.12);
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
  color: #1D4ED8;
  background: rgba(37, 99, 235, 0.09);
  border: 1px solid rgba(37, 99, 235, 0.2);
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
