import styled from 'styled-components';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import MailIcon from '@mui/icons-material/Mail';
import { Bio } from '../../data/constants';

const FooterContainer = styled.footer`
  width: 100%;
  padding: 2.5rem 1.5rem;
  display: flex;
  justify-content: center;
  border-top: 1px solid rgba(30, 58, 138, 0.1);
  background: #D4DFEE;
`;

const FooterWrapper = styled.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  align-items: center;
  color: ${({ theme }) => theme.text_primary};
`;

const Logo = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 1.25rem;
  background: linear-gradient(135deg, #1D4ED8 0%, #0D9488 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 1.8rem;
  justify-content: center;
`;

const NavLink = styled.a`
  color: ${({ theme }) => theme.text_secondary};
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  transition: color 0.2s ease;
  &:hover {
    color: ${({ theme }) => theme.text_primary};
  }
`;

const SocialMediaIcons = styled.div`
  display: flex;
  gap: 14px;
`;

const SocialMediaIcon = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: #FFFFFF;
  border: 1px solid rgba(15, 23, 42, 0.08);
  color: ${({ theme }) => theme.text_secondary};
  transition: all 0.2s ease;
  &:hover {
    color: #FFFFFF;
    border-color: transparent;
    background: linear-gradient(135deg, #1D4ED8 0%, #0D9488 100%);
  }
`;

const Copyright = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.soft2};
  text-align: center;
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterWrapper>
        <Logo>Harshavardhan Kakarla</Logo>
        <Nav>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#experience">Experience</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#education">Education</NavLink>
          <NavLink href="#certifications">Certifications</NavLink>
        </Nav>
        <SocialMediaIcons>
          <SocialMediaIcon href={Bio.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon fontSize="small" />
          </SocialMediaIcon>
          <SocialMediaIcon href={Bio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon fontSize="small" />
          </SocialMediaIcon>
          <SocialMediaIcon href={Bio.mail.replace(/\s+/g, '')} target="_blank" rel="noreferrer" aria-label="Email">
            <MailIcon fontSize="small" />
          </SocialMediaIcon>
        </SocialMediaIcons>
        <Copyright>
          &copy; {new Date().getFullYear()} Harshavardhan Kakarla. All rights reserved.
        </Copyright>
      </FooterWrapper>
    </FooterContainer>
  );
}

export default Footer;
