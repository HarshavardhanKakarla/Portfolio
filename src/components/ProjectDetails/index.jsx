import { CloseRounded, GitHub, LinkedIn, Launch } from '@mui/icons-material';
import { Modal } from '@mui/material';
import React from 'react'
import styled from 'styled-components'

const isValidUrl = (url) => {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.length > 4 && trimmed !== '--' && (trimmed.startsWith('http://') || trimmed.startsWith('https://'));
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  background-color: rgba(3, 5, 10, 0.82);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow-y: auto;
  padding: 40px 16px;
`;

const Wrapper = styled.div`
  max-width: 780px;
  width: 100%;
  border-radius: 20px;
  background: #0F172A;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.65);
  color: ${({ theme }) => theme.text_primary};
  padding: 28px;
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 12px;
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.05);
  color: #F8FAFC;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.14);
  }
`;

const Image = styled.img`
  width: 100%;
  max-height: 380px;
  object-fit: cover;
  object-position: top center;
  border-radius: 12px;
  margin-top: 24px;
  border: 1px solid rgba(255, 255, 255, 0.08);
`;

const Title = styled.h2`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin-top: 8px;
  padding-right: 40px;
`;

const DateText = styled.div`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.accent};
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 4px 0;
`;

const Tag = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 500;
  color: #C4B5FD;
  padding: 4px 10px;
  border-radius: 8px;
  background-color: rgba(124, 58, 237, 0.16);
  border: 1px solid rgba(124, 58, 237, 0.3);
`;

const Desc = styled.p`
  font-size: 0.98rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.text_secondary};
`;

const Label = styled.div`
  font-size: 1.05rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin-top: 6px;
`;

const Members = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Member = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const MemberImage = styled.img`
  width: 42px;
  height: 42px;
  object-fit: cover;
  border-radius: 50%;
`;

const MemberName = styled.div`
  font-size: 0.95rem;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
  gap: 12px;
  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

const Button = styled.a`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  font-size: 0.95rem;
  font-weight: 600;
  color: #FFFFFF;
  padding: 12px 18px;
  border-radius: 12px;
  background: ${({ dull }) =>
    dull ? 'rgba(255, 255, 255, 0.06)' : 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)'};
  border: 1px solid ${({ dull }) => (dull ? 'rgba(255, 255, 255, 0.12)' : 'transparent')};
  cursor: pointer;
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    opacity: 0.95;
  }
`;

const ProjectDetails = ({ openModal, setOpenModal }) => {
  const project = openModal?.project;
  const hasGithub = isValidUrl(project?.github);
  const hasWebapp = isValidUrl(project?.webapp);

  return (
    <Modal open={true} onClose={() => setOpenModal({ state: false, project: null, certificate: null })}>
      <Container onClick={() => setOpenModal({ state: false, project: null, certificate: null })}>
        <Wrapper onClick={(e) => e.stopPropagation()}>
          <CloseBtn onClick={() => setOpenModal({ state: false, project: null, certificate: null })}>
            <CloseRounded fontSize="small" />
          </CloseBtn>

          {project?.image && <Image src={project.image} alt={project.title} />}
          <Title>{project?.title}</Title>
          <DateText>{project?.date}</DateText>
          <Tags>
            {project?.tags?.map((tag, idx) => (
              <Tag key={idx}>{tag}</Tag>
            ))}
          </Tags>
          <Desc>{project?.description}</Desc>

          {project?.member && (
            <>
              <Label>Members</Label>
              <Members>
                {project.member.map((member, idx) => (
                  <Member key={idx}>
                    <MemberImage src={member.img} alt={member.name} />
                    <MemberName>{member.name}</MemberName>
                    <a href={member.github} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                      <GitHub fontSize="small" />
                    </a>
                    <a href={member.linkedin} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                      <LinkedIn fontSize="small" />
                    </a>
                  </Member>
                ))}
              </Members>
            </>
          )}

          <ButtonGroup>
            {hasGithub && (
              <Button dull href={project.github.trim()} target="_blank" rel="noreferrer">
                <GitHub fontSize="small" /> View Code
              </Button>
            )}
            {hasWebapp && (
              <Button href={project.webapp.trim()} target="_blank" rel="noreferrer">
                <Launch fontSize="small" /> View Live Demo
              </Button>
            )}
          </ButtonGroup>
        </Wrapper>
      </Container>
    </Modal>
  )
}

export default ProjectDetails
