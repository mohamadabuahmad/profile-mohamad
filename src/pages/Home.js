import React, { useEffect } from 'react';
import PageShell from '../components/PageShell';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import useScrollSpy from '../hooks/useScrollSpy';
import { SECTIONS } from '../i18n/locales';
import About from '../sections/About';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Skills from '../sections/Skills';
import Contact from '../sections/Contact';

// The page renders after load, so the browser can't jump to a #hash by itself.
const useInitialHash = () => {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView();
  }, []);
};

const Layout = () => {
  const active = useScrollSpy(SECTIONS);
  useInitialHash();

  return (
    <div className="layout" id="top">
      <Sidebar active={active} />
      <main id="main" tabIndex={-1} className="content">
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </div>
  );
};

const Home = ({ locale }) => (
  <PageShell locale={locale} meta="home">
    <Layout />
  </PageShell>
);

export default Home;
