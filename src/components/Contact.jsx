import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';

const Section = styled.section`
  padding: 100px 2rem;
  display: flex;
  justify-content: center;
`;

const FormContainer = styled(motion.div)`
  width: 100%;
  max-width: 600px;
  padding: 3rem;
  border-radius: 20px;
  
  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const Title = styled.h2`
  margin-bottom: 2rem;
  text-align: center;
  color: var(--accent-color);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Input = styled.input`
  padding: 1rem;
  background: rgba(255,255,255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 8px;
  color: var(--text-color);
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: var(--accent-color);
  }
`;

const TextArea = styled.textarea`
  padding: 1rem;
  background: rgba(255,255,255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 8px;
  color: var(--text-color);
  font-family: inherit;
  min-height: 150px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: var(--accent-color);
  }
`;

const SubmitBtn = styled.button`
  padding: 1rem;
  background: var(--accent-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.9;
  }
  
  &:disabled {
    background: #555;
    cursor: not-allowed;
  }
`;

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Replace these with your actual EmailJS credentials
    emailjs.sendForm('service_ogi7s99', 'template_qrfx9jx', form.current, 'CtJpWp8ggt_1ECzQu')
      .then((result) => {
          setStatus('success');
          form.current.reset();
          setTimeout(() => setStatus(''), 5000);
      }, (error) => {
          setStatus('error');
      });
  };

  return (
    <Section id="contact">
      <FormContainer className="glass"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Title>Get In Touch</Title>
        <Form ref={form} onSubmit={sendEmail}>
          <Input type="text" name="user_name" placeholder="Your Name" required />
          <Input type="email" name="user_email" placeholder="Your Email" required />
          <Input type="text" name="subject" placeholder="Subject" required />
          <TextArea name="message" placeholder="Message" required />
          <SubmitBtn type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </SubmitBtn>
          
          {status === 'success' && <p style={{color: 'green', textAlign:'center'}}>Message sent successfully!</p>}
          {status === 'error' && <p style={{color: 'red', textAlign:'center'}}>Failed to send. Please try again.</p>}
        </Form>
      </FormContainer>
    </Section>
  );
};

export default Contact;