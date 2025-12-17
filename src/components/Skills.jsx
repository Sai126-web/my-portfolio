import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { skillsData } from '../data';

const Section = styled.section`
  padding: 100px 2rem;
  background: var(--bg-color);
`;

const Title = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 4rem;
  
  span {
    border-bottom: 3px solid var(--accent-color);
  }
`;

const Grid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const SkillCard = styled(motion.div)`
  padding: 2rem;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  transition: transform 0.3s;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-5px);
    border-color: ${({ color }) => color};
    box-shadow: 0 10px 30px -10px ${({ color }) => color};
  }
`;

const IconWrapper = styled.div`
  font-size: 3rem;
  color: ${({ color }) => color};
  margin-bottom: 1rem;
`;

const SkillName = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
`;

const ProgressBarContainer = styled.div`
  width: 100%;
  height: 8px;
  background: var(--glass-border);
  border-radius: 4px;
  overflow: hidden;
`;

const ProgressBar = styled(motion.div)`
  height: 100%;
  background: ${({ color }) => color};
  border-radius: 4px;
  box-shadow: 0 0 10px ${({ color }) => color};
`;

const Skills = () => {
  return (
    <Section id="skills">
      <Title><span>Technical Skills</span></Title>
      <Grid>
        {skillsData.map((skill, index) => (
          <SkillCard 
            key={index} 
            className="glass" 
            color={skill.color}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <IconWrapper color={skill.color}>{skill.icon}</IconWrapper>
            <SkillName>{skill.name}</SkillName>
            <ProgressBarContainer>
              <ProgressBar 
                color={skill.color}
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </ProgressBarContainer>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{skill.level}%</span>
          </SkillCard>
        ))}
      </Grid>
    </Section>
  );
};

export default Skills;