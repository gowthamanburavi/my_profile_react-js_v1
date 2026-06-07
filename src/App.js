'use client';
import { useState, useEffect } from 'react';
import { AboutMe } from './components/AboutMe/AboutMe';
import { Contact } from './components/ContactMe/Contact';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { NavBar } from './components/Navigation/NavBar';
import { Projects } from './components/Projects/Projects';
import { Skills } from './components/Skills/Skills';
import { Timeline } from './components/Timeline/Timeline';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="App">
      <NavBar theme={theme} toggleTheme={toggleTheme} />
      <Header />
      <AboutMe />
      <Skills />
      <Projects />
      <Timeline />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
