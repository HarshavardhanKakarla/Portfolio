import React from 'react'
import styled from 'styled-components'

const Card = styled.div`
  background: rgba(244, 247, 252, 0.92);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(30, 58, 138, 0.12);
  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.06);
  border-radius: 18px;
  overflow: hidden;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  cursor: pointer;
  height: 100%;
  transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(37, 99, 235, 0.42);
    box-shadow: 0 20px 44px rgba(37, 99, 235, 0.14);
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 180px;
  border-radius: 12px;
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.06);
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s ease;

  ${Card}:hover & {
    transform: scale(1.04);
  }
`;

const Tags = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
`;

const Tag = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 500;
  color: #0369A1;
  background: rgba(2, 132, 199, 0.08);
  border: 1px solid rgba(2, 132, 199, 0.2);
  padding: 3px 9px;
  border-radius: 6px;
`;

const Details = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Title = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.15rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const Subtitle = styled.div`
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme }) => theme.accent};
`;

const DateText = styled.div`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: ${({ theme }) => theme.text_secondary};
  margin-top: 2px;
`;

const CertificationCard = ({ certificate, setOpenModal }) => {
  return (
    <Card onClick={() => setOpenModal({ state: true, certificate })}>
      <ImageWrapper>
        <Image src={certificate.image} alt={certificate.title} loading="lazy" />
      </ImageWrapper>
      <Tags>
        {certificate.tags?.map((tag, index) => (
          <Tag key={index}>{tag}</Tag>
        ))}
      </Tags>
      <Details>
        <Title>{certificate.title}</Title>
        <Subtitle>{certificate.organisation}</Subtitle>
        <DateText>{certificate.date}</DateText>
      </Details>
    </Card>
  )
}

export default CertificationCard
