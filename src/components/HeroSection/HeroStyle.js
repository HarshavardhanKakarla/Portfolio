import styled, { keyframes } from "styled-components";

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
    filter: blur(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
`;

const floatSlow = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const pulseGlow = keyframes`
  0%, 100% {
    box-shadow: 0 0 8px #10B981;
    transform: scale(1);
  }
  50% {
    box-shadow: 0 0 16px #34D399;
    transform: scale(1.18);
  }
`;

export const HeroContainer = styled.section`
  display: flex;
  justify-content: center;
  position: relative;
  padding: 72px 24px 88px;
  z-index: 1;
  overflow: hidden;

  @media (max-width: 960px) {
    padding: 48px 18px 64px;
  }
`;

export const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: flex-end;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  max-width: 1360px;
  overflow: hidden;
  padding: 0 30px;
  transform: translateX(-50%) translateY(-50%);
  opacity: 0.45;
  pointer-events: none;

  @media (max-width: 960px) {
    justify-content: center;
    padding: 0;
  }
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  gap: 48px;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 36px;
  }
`;

export const HeroLeftContainer = styled.div`
  flex: 1.25;
  min-width: 0;
  order: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: 960px) {
    order: 2;
    align-items: center;
    text-align: center;
  }
`;

export const StatusPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.12);
  border: 1px solid rgba(124, 58, 237, 0.3);
  color: #E2E8F0;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 500;
  margin-bottom: 20px;

  span.dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #10B981;
    animation: ${pulseGlow} 2.4s ease-in-out infinite;
  }
`;

export const Title = styled.h1`
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: clamp(2.4rem, 4.8vw, 3.75rem);
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.12;
  letter-spacing: -0.03em;
  margin-bottom: 14px;
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;

  span.gradient {
    background: linear-gradient(135deg, #A78BFA 0%, #38BDF8 60%, #2DD4BF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

export const TextLoop = styled.div`
  font-weight: 600;
  font-size: clamp(1.25rem, 2.2vw, 1.75rem);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.5;
  margin-bottom: 18px;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const Span = styled.span`
  color: ${({ theme }) => theme.accent};
  font-family: 'Space Grotesk', sans-serif;
`;

export const SubTitle = styled.p`
  font-size: 1.05rem;
  line-height: 1.72;
  margin-bottom: 28px;
  max-width: 580px;
  color: ${({ theme }) => theme.text_secondary};

  @media (max-width: 640px) {
    font-size: 0.96rem;
  }
`;

export const CTAGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const ResumeButton = styled.a`
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 13px 28px;
  color: #FFFFFF;
  border-radius: 12px;
  cursor: pointer;
  font-size: 0.98rem;
  font-weight: 600;
  background: linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%);
  box-shadow: 0 10px 30px rgba(124, 58, 237, 0.35);
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 36px rgba(124, 58, 237, 0.5);
  }
`;

export const SecondaryButton = styled.a`
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 26px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  cursor: pointer;
  font-size: 0.98rem;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: all 0.25s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(56, 189, 248, 0.45);
    transform: translateY(-2px);
  }
`;

export const SocialMediaIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const SocialMediaIcon = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: ${({ theme }) => theme.text_secondary};
  transition: all 0.2s ease;

  &:hover {
    color: #FFFFFF;
    background: rgba(124, 58, 237, 0.22);
    border-color: rgba(124, 58, 237, 0.5);
    transform: translateY(-2px);
  }
`;

export const HeroRightContainer = styled.div`
  flex: 0.85;
  display: flex;
  order: 2;
  justify-content: flex-end;
  align-items: center;
  position: relative;

  @media (max-width: 960px) {
    order: 1;
    justify-content: center;
  }
`;

export const ImageFrame = styled.div`
  position: relative;
  padding: 6px;
  border-radius: 28px;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.7), rgba(6, 182, 212, 0.7));
  box-shadow:
    0 0 60px rgba(124, 58, 237, 0.22),
    0 0 90px rgba(6, 182, 212, 0.12);
  animation: ${floatSlow} 6s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Img = styled.img`
  display: block;
  width: 340px;
  height: 360px;
  object-fit: cover;
  border-radius: 22px;
  background: #0D111A;

  @media (max-width: 640px) {
    width: 260px;
    height: 280px;
  }
`;

export const FloatingBadge = styled.div`
  position: absolute;
  bottom: -16px;
  left: -18px;
  padding: 10px 16px;
  border-radius: 14px;
  background: rgba(15, 23, 42, 0.92);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  gap: 2px;

  strong {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.9rem;
    color: #F8FAFC;
  }

  span {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem;
    color: #38BDF8;
  }

  @media (max-width: 640px) {
    left: 50%;
    transform: translateX(-50%);
    bottom: -18px;
    white-space: nowrap;
  }
`;
