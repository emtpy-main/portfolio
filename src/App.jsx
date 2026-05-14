import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import ProjectShowcase from './components/ProjectShowcase';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="mesh-bg" />
      <Navbar />
      <main className="relative z-0">
        <Hero />
        <About />
        <Skills />
        <ProjectShowcase />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
