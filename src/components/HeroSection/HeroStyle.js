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

const gradientShift = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const auraPulse = keyframes`
  0%, 100% {
    opacity: 0.55;
    transform: scale(0.98);
  }
  50% {
    opacity: 0.85;
    transform: scale(1.04);
  }
`;

export const HeroContainer = styled.section`
  display: flex;
  justify-content: center;
  position: relative;
  padding: 76px 24px 92px;
  z-index: 1;
  overflow: hidden;

  @media (max-width: 960px) {
    padding: 48px 18px 68px;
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
  opacity: 0.5;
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
  gap: 52px;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 40px;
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
  padding: 6px 15px;
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.14);
  border: 1px solid rgba(124, 58, 237, 0.35);
  color: #E2E8F0;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 500;
  margin-bottom: 20px;
  animation: ${fadeUp} 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;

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
  font-size: clamp(2.5rem, 5vw, 3.9rem);
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 14px;
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;

  span.gradient {
    background: linear-gradient(120deg, #A78BFA 0%, #38BDF8 45%, #2DD4BF 75%, #A78BFA 100%);
    background-size: 200% 200%;
    animation: ${gradientShift} 6s ease infinite;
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
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.16s both;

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
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both;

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
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.32s both;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const ResumeButton = styled.a`
  position: relative;
  overflow: hidden;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 30px;
  color: #FFFFFF;
  border-radius: 12px;
  cursor: pointer;
  font-size: 0.98rem;
  font-weight: 600;
  background: linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%);
  box-shadow: 0 10px 30px rgba(124, 58, 237, 0.38);
  transition: all 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(115deg, transparent, rgba(255, 255, 255, 0.24), transparent);
    transition: left 0.55s ease;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 38px rgba(6, 182, 212, 0.45);
    &::before {
      left: 140%;
    }
  }
`;

export const SecondaryButton = styled.a`
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 26px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  cursor: pointer;
  font-size: 0.98rem;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(8px);
  transition: all 0.25s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.09);
    border-color: rgba(56, 189, 248, 0.5);
    transform: translateY(-2px);
  }
`;

export const SocialMediaIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.4s both;
`;

export const SocialMediaIcon = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.09);
  color: ${({ theme }) => theme.text_secondary};
  transition: all 0.22s ease;

  &:hover {
    color: #FFFFFF;
    background: rgba(124, 58, 237, 0.24);
    border-color: rgba(124, 58, 237, 0.55);
    transform: translateY(-3px);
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
  padding: 4px;
  border-radius: 28px;
  background: linear-gradient(135deg, #7C3AED 0%, #06B6D4 50%, #F59E0B 100%);
  background-size: 200% 200%;
  animation: ${floatSlow} 6s ease-in-out infinite, ${gradientShift} 8s ease infinite;
  box-shadow:
    0 20px 50px rgba(0, 0, 0, 0.55),
    0 0 60px rgba(124, 58, 237, 0.28),
    0 0 90px rgba(6, 182, 212, 0.16);
  transition: transform 0.35s ease;

  &::before {
    content: '';
    position: absolute;
    inset: -18px;
    border-radius: 36px;
    background: radial-gradient(circle, rgba(124, 58, 237, 0.35) 0%, rgba(6, 182, 212, 0.2) 45%, transparent 72%);
    filter: blur(22px);
    z-index: -1;
    animation: ${auraPulse} 5s ease-in-out infinite;
  }

  &:hover {
    transform: scale(1.02);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    &::before {
      animation: none;
    }
  }
`;

export const Img = styled.img`
  display: block;
  width: 350px;
  height: 410px;
  object-fit: cover;
  object-position: center 15%;
  border-radius: 24px;
  background: #0D111A;

  @media (max-width: 640px) {
    width: 270px;
    height: 320px;
  }
`;
