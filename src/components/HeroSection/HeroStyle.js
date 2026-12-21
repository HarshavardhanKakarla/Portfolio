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
    opacity: 0.45;
    transform: scale(0.98);
  }
  50% {
    opacity: 0.75;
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
  opacity: 0.35;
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

export const Title = styled.h1`
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: clamp(2.5rem, 5vw, 3.9rem);
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 14px;
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;

  span.gradient {
    background: linear-gradient(120deg, #1D4ED8 0%, #0D9488 50%, #4F46E5 100%);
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
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const Span = styled.span`
  color: ${({ theme }) => theme.primary};
  font-family: 'Space Grotesk', sans-serif;
`;

export const SubTitle = styled.p`
  font-size: 1.05rem;
  line-height: 1.72;
  margin-bottom: 28px;
  max-width: 580px;
  color: ${({ theme }) => theme.text_secondary};
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.22s both;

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
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both;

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
  background: linear-gradient(135deg, #2563EB 0%, #0D9488 100%);
  box-shadow: 0 10px 26px rgba(37, 99, 235, 0.28);
  transition: all 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(115deg, transparent, rgba(255, 255, 255, 0.26), transparent);
    transition: left 0.55s ease;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 32px rgba(79, 70, 229, 0.38);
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
  font-weight: 600;
  background: rgba(244, 247, 252, 0.9);
  border: 1px solid rgba(30, 58, 138, 0.14);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
  transition: all 0.25s ease;

  &:hover {
    border-color: rgba(79, 70, 229, 0.45);
    color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(79, 70, 229, 0.1);
  }
`;

export const SocialMediaIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${fadeUp} 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.38s both;
`;

export const SocialMediaIcon = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: #FFFFFF;
  border: 1px solid rgba(15, 23, 42, 0.1);
  color: ${({ theme }) => theme.text_secondary};
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  transition: all 0.22s ease;

  &:hover {
    color: #FFFFFF;
    background: linear-gradient(135deg, #4F46E5 0%, #0284C7 100%);
    border-color: transparent;
    transform: translateY(-3px);
    box-shadow: 0 8px 18px rgba(79, 70, 229, 0.25);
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
  padding: 5px;
  border-radius: 28px;
  background: linear-gradient(135deg, #4F46E5 0%, #0284C7 50%, #D97706 100%);
  background-size: 200% 200%;
  animation: ${floatSlow} 6s ease-in-out infinite, ${gradientShift} 8s ease infinite;
  box-shadow:
    0 24px 54px rgba(15, 23, 42, 0.14),
    0 0 40px rgba(79, 70, 229, 0.16);
  transition: transform 0.35s ease;

  &::before {
    content: '';
    position: absolute;
    inset: -16px;
    border-radius: 36px;
    background: radial-gradient(circle, rgba(79, 70, 229, 0.22) 0%, rgba(14, 165, 233, 0.16) 45%, transparent 72%);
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
  background: #FFFFFF;

  @media (max-width: 640px) {
    width: 270px;
    height: 320px;
  }
`;
