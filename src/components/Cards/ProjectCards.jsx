import React from 'react'
import styled from 'styled-components'
import { GitHub, Launch } from '@mui/icons-material'

const isValidUrl = (url) => {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.length > 4 && trimmed !== '--' && (trimmed.startsWith('http://') || trimmed.startsWith('https://'));
};

const Card = styled.article`
  position: relative;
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
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;
  width: 100%;
  height: 100%;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(
      115deg,
      transparent 0%,
      rgba(79, 70, 229, 0.06) 50%,
      transparent 100%
    );
    transition: left 0.65s ease;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(37, 99, 235, 0.42);
    box-shadow: 0 20px 44px rgba(37, 99, 235, 0.14);

    &::before {
      left: 140%;
    }
  }
`;

const MediaWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 195px;
  border-radius: 12px;
  overflow: hidden;
  background: #F1F5F9;
  border: 1px solid rgba(15, 23, 42, 0.07);
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
  transition: transform 0.45s ease;

  ${Card}:hover & {
    transform: scale(1.04);
  }
`;

const FallbackBanner = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(2, 132, 199, 0.12) 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  gap: 8px;

  span.cat {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #0369A1;
    padding: 3px 10px;
    border-radius: 999px;
    background: rgba(2, 132, 199, 0.1);
    border: 1px solid rgba(2, 132, 199, 0.22);
  }

  strong {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.15rem;
    color: #0F172A;
    line-height: 1.3;
  }
`;

const LiveBadge = styled.span`
  position: absolute;
  top: 10px;
  right: 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(16, 185, 129, 0.4);
  color: #047857;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.68rem;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #10B981;
    box-shadow: 0 0 8px #10B981;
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
  color: #1D4ED8;
  background: rgba(37, 99, 235, 0.09);
  border: 1px solid rgba(37, 99, 235, 0.2);
  padding: 3px 9px;
  border-radius: 6px;
`;

const Details = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
`;

const Title = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.15rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.3;
`;

const DateText = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: ${({ theme }) => theme.text_secondary};
  white-space: nowrap;
  margin-top: 3px;
`;

const Description = styled.p`
  font-size: 0.88rem;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_secondary};
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const FooterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  margin-top: auto;
  border-top: 1px solid rgba(15, 23, 42, 0.07);
  gap: 10px;
`;

const ActionLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const IconLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ primary }) => (primary ? '#0369A1' : '#334155')};
  text-decoration: none;
  padding: 5px 10px;
  border-radius: 8px;
  background: ${({ primary }) => (primary ? 'rgba(2, 132, 199, 0.08)' : '#F8FAFC')};
  border: 1px solid ${({ primary }) => (primary ? 'rgba(2, 132, 199, 0.22)' : 'rgba(15, 23, 42, 0.1)')};
  transition: all 0.2s ease;

  &:hover {
    background: ${({ primary }) => (primary ? 'rgba(2, 132, 199, 0.16)' : '#E2E8F0')};
    color: #0F172A;
  }
`;

const DetailsHint = styled.span`
  font-size: 0.78rem;
  font-weight: 500;
  color: ${({ theme }) => theme.primary};
`;

const ProjectCards = ({ project, setOpenModal }) => {
  const hasLiveDemo = isValidUrl(project.webapp);
  const visibleTags = project.tags?.slice(0, 4) || [];
  const extraCount = (project.tags?.length || 0) - visibleTags.length;

  return (
    <Card onClick={() => setOpenModal({ state: true, project })}>
      <MediaWrapper>
        {project.image ? (
          <Image src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <FallbackBanner>
            <span className="cat">{project.category || 'project'}</span>
            <strong>{project.title}</strong>
          </FallbackBanner>
        )}
        {hasLiveDemo && <LiveBadge>Live</LiveBadge>}
      </MediaWrapper>

      <Tags>
        {visibleTags.map((tag, index) => (
          <Tag key={index}>{tag}</Tag>
        ))}
        {extraCount > 0 && <Tag>+{extraCount}</Tag>}
      </Tags>

      <Details>
        <HeaderRow>
          <Title>{project.title}</Title>
          <DateText>{project.date}</DateText>
        </HeaderRow>
        <Description>{project.description}</Description>
      </Details>

      <FooterRow>
        <ActionLinks onClick={(e) => e.stopPropagation()}>
          {isValidUrl(project.github) && (
            <IconLink href={project.github.trim()} target="_blank" rel="noreferrer">
              <GitHub style={{ fontSize: 15 }} /> Code
            </IconLink>
          )}
          {hasLiveDemo && (
            <IconLink primary href={project.webapp.trim()} target="_blank" rel="noreferrer">
              <Launch style={{ fontSize: 15 }} /> Demo
            </IconLink>
          )}
        </ActionLinks>
        <DetailsHint>Details →</DetailsHint>
      </FooterRow>
    </Card>
  )
}

export default ProjectCards
