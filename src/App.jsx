import React, { useState, useEffect } from 'react';
import { GlobalStyles } from './GlobalStyles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
  const [theme, setTheme] = useState('dark');

  // Load theme from local storage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // Update DOM and Local Storage when theme changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <GlobalStyles />
      <Navbar toggleTheme={toggleTheme} theme={theme} />
      <Hero />
      <Skills />
      <Certifications />
      <Contact />
      
      {/* Simple Footer */}
      <footer style={{ 
        textAlign: 'center', 
        padding: '2rem', 
        color: 'var(--text-secondary)',
        borderTop: '1px solid var(--glass-border)'
      }}>
        <p>&copy; {new Date().getFullYear()} {`{ YourName }`}. Built with React.</p>
      </footer>
    </>
  );
}

export default App;