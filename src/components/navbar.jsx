import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link } from 'react-scroll';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';
import { navLinks } from '../data';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  height: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  z-index: 1000;
  transition: all 0.3s ease;
  
  &.scrolled {
    height: 70px;
  }
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--accent-color);
  cursor: pointer;
  letter-spacing: 1px;
`;

const Menu = styled.ul`
  display: flex;
  gap: 2rem;
  list-style: none;

  @media (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
    flex-direction: column;
    position: absolute;
    top: 80px;
    right: 0;
    width: 100%;
    background: var(--bg-color);
    padding: 2rem;
    align-items: center;
    border-bottom: 1px solid var(--glass-border);
  }
`;

const NavLink = styled(Link)`
  color: var(--text-color);
  font-weight: 500;
  cursor: pointer;
  transition: color 0.3s;

  &:hover {
    color: var(--accent-color);
  }
`;

const ThemeToggle = styled.button`
  background: none;
  border: none;
  color: var(--text-color);
  font-size: 1.2rem;
  cursor: pointer;
  margin-left: 2rem;
  transition: transform 0.3s ease;

  &:hover {
    transform: rotate(20deg);
    color: var(--accent-color);
  }
`;

const MobileIcon = styled.div`
  display: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-color);

  @media (max-width: 768px) {
    display: block;
  }
`;

const Navbar = ({ toggleTheme, theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Nav className={`${scrolled ? 'glass' : ''} ${scrolled ? 'scrolled' : ''}`}>
      <Logo onClick={() => window.scrollTo(0,0)}>{`{ Sreenivas Ajay }`}</Logo>
      
      <MobileIcon onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </MobileIcon>

      <Menu isOpen={isOpen}>
        {navLinks.map((link) => (
          <li key={link.name}>
            <NavLink 
              to={link.to} 
              smooth={true} 
              duration={500} 
              offset={-70}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </NavLink>
          </li>
        ))}
        <ThemeToggle onClick={toggleTheme}>
          {theme === 'light' ? <FaMoon /> : <FaSun />}
        </ThemeToggle>
      </Menu>
    </Nav>
  );
};

export default Navbar;