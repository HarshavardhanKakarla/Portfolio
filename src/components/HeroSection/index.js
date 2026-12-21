import React from 'react'
import HeroBgAnimation from '../HeroBgAnimation'
import {
  HeroContainer,
  HeroBg,
  HeroLeftContainer,
  HeroRightContainer,
  ImageFrame,
  Img,
  FloatingBadge,
  HeroInnerContainer,
  StatusPill,
  TextLoop,
  Title,
  Span,
  SubTitle,
  CTAGroup,
  SocialMediaIcons,
  SocialMediaIcon,
  ResumeButton,
  SecondaryButton,
} from './HeroStyle'
import HeroIm from '../../images/c1.jpg'
import Typewriter from 'typewriter-effect';
import { Bio } from '../../data/constants';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import MailIcon from '@mui/icons-material/Mail';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';

const HeroSection = () => {
  return (
    <div id="about">
      <HeroContainer>
        <HeroBg>
          <HeroBgAnimation />
        </HeroBg>
        <HeroInnerContainer>
          <HeroLeftContainer id="Left">
            <StatusPill>
              <span className="dot" />
              NIT Patna &apos;27 • IISc Bengaluru &amp; IIT Kanpur Research
            </StatusPill>
            <Title>
              Hi, I&apos;m <br />
              <span className="gradient">{Bio.name}</span>
            </Title>
            <TextLoop>
              I build as a
              <Span>
                <Typewriter
                  options={{
                    strings: Bio.roles,
                    autoStart: true,
                    loop: true,
                  }}
                />
              </Span>
            </TextLoop>
            <SubTitle>{Bio.description}</SubTitle>

            <CTAGroup>
              <ResumeButton href={Bio.resume} target="_blank" rel="noreferrer">
                Check Resume <ArrowOutwardIcon fontSize="small" />
              </ResumeButton>
              <SecondaryButton href="#projects">
                Explore Projects
              </SecondaryButton>
            </CTAGroup>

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
          </HeroLeftContainer>

          <HeroRightContainer id="Right">
            <ImageFrame>
              <Img src={HeroIm} alt="Harshavardhan Kakarla" />
              <FloatingBadge>
                <strong>AI • CV • Full-Stack</strong>
                <span>450+ DSA • RAG &amp; ROS 2</span>
              </FloatingBadge>
            </ImageFrame>
          </HeroRightContainer>
        </HeroInnerContainer>
      </HeroContainer>
    </div>
  )
}

export default HeroSection
