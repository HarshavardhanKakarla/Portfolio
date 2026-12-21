import { Link as LinkR } from 'react-router-dom';
import styled from 'styled-components';

export const Nav = styled.header`
  background: rgba(7, 9, 15, 0.78);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  position: sticky;
  top: 0;
  z-index: 50;
  transition: all 0.3s ease;
`;

export const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  z-index: 1;
  width: 100%;
  padding: 0 24px;
  max-width: 1240px;
`;

export const NavLogo = styled(LinkR)`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
`;

export const LogoBadge = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  box-shadow: 0 0 20px rgba(124, 58, 237, 0.35);
`;

export const Span = styled.span`
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text_primary};
  span {
    color: ${({ theme }) => theme.accent};
  }
`;

export const NavItems = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  list-style: none;

  @media screen and (max-width: 820px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.925rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease;
  text-decoration: none;
  position: relative;
  padding: 4px 0;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -2px;
    width: 0%;
    height: 2px;
    background: linear-gradient(90deg, #7C3AED, #06B6D4);
    border-radius: 2px;
    transition: width 0.25s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.text_primary};
    &::after {
      width: 100%;
    }
  }
`;

export const GitHubButton = styled.a`
  border: 1px solid rgba(124, 58, 237, 0.45);
  background: rgba(124, 58, 237, 0.12);
  justify-content: center;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  border-radius: 999px;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  padding: 0 18px;
  font-weight: 500;
  text-decoration: none;
  font-size: 0.875rem;
  transition: all 0.25s ease;

  &:hover {
    background: linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%);
    border-color: transparent;
    color: #FFFFFF;
    box-shadow: 0 0 24px rgba(124, 58, 237, 0.4);
    transform: translateY(-1px);
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  @media screen and (max-width: 820px) {
    display: none;
  }
`;

export const MobileIcon = styled.div`
  display: none;
  @media screen and (max-width: 820px) {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    cursor: pointer;
    color: ${({ theme }) => theme.text_primary};
    padding: 6px;
  }
`;

export const MobileMenu = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
  position: absolute;
  top: 72px;
  right: 0;
  width: 100%;
  padding: 20px 28px 28px;
  background: rgba(13, 17, 26, 0.96);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.35s ease;
  transform: ${({ isOpen }) => (isOpen ? 'translateY(0)' : 'translateY(-16px)')};
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.45);
  opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
  pointer-events: ${({ isOpen }) => (isOpen ? 'auto' : 'none')};
  z-index: 49;
`;

export const MobileLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  font-size: 1rem;
  cursor: pointer;
  transition: color 0.2s ease;
  text-decoration: none;
  padding: 4px 0;
  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`;
