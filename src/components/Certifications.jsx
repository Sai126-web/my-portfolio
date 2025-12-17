import React from 'react';
import styled from 'styled-components';
import { certificationsData } from '../data';
import { FaExternalLinkAlt } from 'react-icons/fa';

const Section = styled.section`
  padding: 100px 2rem;
`;

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const Header = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  text-align: center;
`;

const CertCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem;
  margin-bottom: 1.5rem;
  border-radius: 12px;
  transition: all 0.3s ease;

  &:hover {
    background: var(--glass-bg);
    border-color: var(--accent-color);
  }

  @media (max-width: 600px) {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
`;

const Info = styled.div`
  h3 {
    font-size: 1.3rem;
    margin-bottom: 0.5rem;
  }
  p {
    color: var(--text-secondary);
    font-size: 0.95rem;
  }
`;

const LinkBtn = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 10px 20px;
  border: 1px solid var(--accent-color);
  border-radius: 20px;
  color: var(--accent-color);
  font-size: 0.9rem;
  transition: all 0.3s;

  &:hover {
    background: var(--accent-color);
    color: white;
  }
`;

const Certifications = () => {
  return (
    <Section id="certifications">
      <Container>
        <Header>Certifications & Accomplishments</Header>
        {certificationsData.map((cert, index) => (
          <CertCard key={index} className="glass">
            <Info>
              <h3>{cert.title}</h3>
              <p>{cert.issuer} • {cert.date}</p>
            </Info>
            <LinkBtn href={cert.link} target="_blank">
              View Credential <FaExternalLinkAlt size={12} />
            </LinkBtn>
          </CertCard>
        ))}
      </Container>
    </Section>
  );
};

export default Certifications;