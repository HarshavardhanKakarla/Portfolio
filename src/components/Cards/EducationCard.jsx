import React from 'react'
import styled from 'styled-components'

const Card = styled.div`
  width: 100%;
  border-radius: 16px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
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
  border-radius: 50%;
  padding: 2px;
  flex-shrink: 0;
`;

const Body = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

const Name = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.12rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const Degree = styled.div`
  font-size: 0.92rem;
  font-weight: 500;
  color: ${({ theme }) => theme.accent};
`;

const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
`;

const DateText = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: ${({ theme }) => theme.text_secondary};
`;

const GradeBadge = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  font-weight: 600;
  color: #047857;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.25);
  padding: 2px 9px;
  border-radius: 6px;
`;

const Description = styled.p`
  font-size: 0.9rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
`;

const EducationCard = ({ education }) => {
  return (
    <Card>
      <Top>
        <Image src={education.img} alt={education.school} />
        <Body>
          <Name>{education.school}</Name>
          <Degree>{education.degree}</Degree>
          <MetaRow>
            <DateText>{education.date}</DateText>
            <GradeBadge>{education.grade}</GradeBadge>
          </MetaRow>
        </Body>
      </Top>
      <Description>{education.desc}</Description>
    </Card>
  )
}

export default EducationCard
