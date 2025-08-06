import React from 'react';
import Navbar from './components/Navbar';
import Summary from './components/Summary';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Summary id="summary" />
        <Skills id="skills" />
        <Experience id="experience" />
        <Contact id="contact" />
      </main>
    </>
  );
}
