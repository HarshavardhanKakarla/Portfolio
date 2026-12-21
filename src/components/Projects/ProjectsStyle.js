import styled from 'styled-components';

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 64px 24px 96px;
`;

export const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
  gap: 14px;
`;

export const Eyebrow = styled.span`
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
  max-width: 640px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
`;

export const ToggleButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  padding: 6px;
  background: rgba(244, 247, 252, 0.9);
  border: 1px solid rgba(30, 58, 138, 0.12);
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
  border-radius: 14px;
  margin: 20px 0 28px;
`;

export const ToggleButton = styled.button`
  padding: 9px 18px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 600;
  transition: all 0.2s ease;
  color: ${({ active, theme }) => (active ? '#FFFFFF' : theme.text_secondary)};
  background: ${({ active }) =>
    active ? 'linear-gradient(135deg, #2563EB 0%, #0D9488 100%)' : 'transparent'};
  box-shadow: ${({ active }) =>
    active ? '0 4px 14px rgba(37, 99, 235, 0.28)' : 'none'};

  &:hover {
    color: ${({ active, theme }) => (active ? '#FFFFFF' : theme.primary)};
    background: ${({ active }) =>
      active ? 'linear-gradient(135deg, #2563EB 0%, #0D9488 100%)' : 'rgba(37, 99, 235, 0.08)'};
  }
`;

export const Divider = styled.div`
  display: none;
`;

export const CardContainer = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
  gap: 26px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;
