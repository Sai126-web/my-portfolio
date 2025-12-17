import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { heroData } from '../data';
import profilePic from '../assets/profile.jpeg';

const Section = styled.section`
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 2rem;
  position: relative;
  overflow: hidden;

  /* Background Glow Blob */
  &::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: var(--accent-color);
    filter: blur(150px);
    opacity: 0.2;
    border-radius: 50%;
    z-index: -1;
    top: -10%;
    right: -10%;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    text-align: center;
    margin-top: 4rem;
  }
`;

const Content = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  
  span {
    color: var(--accent-color);
  }

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.h3`
  font-size: 1.5rem;
  color: var(--text-secondary);
  font-weight: 400;
`;

const TypeWriter = styled.div`
  font-size: 1.25rem;
  font-family: monospace;
  color: var(--accent-color);
  min-height: 1.5em;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  @media (max-width: 968px) {
    justify-content: center;
  }
`;

const Button = styled.a`
  padding: 12px 30px;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.primary {
    background: var(--accent-color);
    color: white;
    box-shadow: 0 0 20px var(--accent-glow);
    border: 2px solid var(--accent-color);
    
    &:hover {
      background: transparent;
      color: var(--accent-color);
      transform: translateY(-3px);
    }
  }

  &.secondary {
    background: transparent;
    border: 2px solid var(--text-color);
    color: var(--text-color);

    &:hover {
      background: var(--text-color);
      color: var(--bg-color);
      transform: translateY(-3px);
    }
  }
`;

const ImageWrapper = styled(motion.div)`
  position: relative;
  width: 100%;
  height: 400px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ProfileImg = styled.div`
  width: 350px;
  height: 350px;
  background: #333; /* Placeholder Color */
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; /* Organic Blob Shape */
/* CHANGE THIS LINE: */
background-image: url(${profilePic});
  background-size: cover;
  background-position: center;
  border: 4px solid var(--glass-border);
  box-shadow: 0 0 50px var(--accent-glow);
  animation: morph 8s ease-in-out infinite;

  @keyframes morph {
    0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
    100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  }
`;

const Hero = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Typing Effect Logic
  useEffect(() => {
    const currentRole = heroData.roles[textIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < currentRole.length) {
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 2000); // Pause at end
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % heroData.roles.length);
      }
    }, isDeleting ? 50 : 150);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <Section id="home">
      <Container>
        <Content
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Subtitle>Hello, I'm</Subtitle>
          <Title>{heroData.name}</Title>
          <Subtitle>{heroData.title}</Subtitle>
          <TypeWriter>{heroData.roles[textIndex].substring(0, charIndex)}|</TypeWriter>
          
          <ButtonGroup>
            <Button className="primary" href="#contact">Contact Me</Button>
            <Button className="secondary">Download CV</Button>
          </ButtonGroup>
        </Content>

        <ImageWrapper
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <ProfileImg />
        </ImageWrapper>
      </Container>
    </Section>
  );
};

export default Hero;