import { useEffect } from 'react';
import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import Contact from './components/sections/Contact';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import GitHubActivity from './components/sections/GitHubActivity';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Accomplishments from './components/sections/Accomplishments';
import StartConversation from './components/sections/StartConversation';

function App() {
  useEffect(() => {
    document.title = "Akshay Patil | Full-Stack & Backend Software Engineer";
  }, []);

  return (
    <Layout>
      {/* 1. Header & Hero Flow */}
      <Hero />
      <Contact />
      <About />

      {/* 2. Portfolio Showcase */}
      <Projects />
      <Experience />
      <GitHubActivity />
      <Education />
      <Skills />
      <Accomplishments />

      {/* 3. Final Closing Section matching screenshot */}
      <StartConversation />
    </Layout>
  );
}

export default App;
