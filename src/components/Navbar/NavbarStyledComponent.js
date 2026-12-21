import { Link as LinkR } from 'react-router-dom';
import styled from 'styled-components';

export const Nav = styled.header`
  background: rgba(227, 234, 244, 0.85);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(30, 58, 138, 0.1);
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
  background: linear-gradient(135deg, #2563EB 0%, #0D9488 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.28);
`;

export const Span = styled.span`
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text_primary};
  span {
    color: ${({ theme }) => theme.primary};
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
    background: linear-gradient(90deg, #4F46E5, #0284C7);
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
  border: 1px solid rgba(37, 99, 235, 0.28);
  background: rgba(244, 247, 252, 0.8);
  justify-content: center;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  border-radius: 999px;
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  padding: 0 18px;
  font-weight: 600;
  text-decoration: none;
  font-size: 0.875rem;
  transition: all 0.25s ease;

  &:hover {
    background: linear-gradient(135deg, #2563EB 0%, #0D9488 100%);
    border-color: transparent;
    color: #FFFFFF;
    box-shadow: 0 6px 20px rgba(37, 99, 235, 0.28);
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
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(15, 23, 42, 0.08);
  transition: all 0.35s ease;
  transform: ${({ isOpen }) => (isOpen ? 'translateY(0)' : 'translateY(-16px)')};
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.1);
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
    color: ${({ theme }) => theme.primary};
  }
`;
