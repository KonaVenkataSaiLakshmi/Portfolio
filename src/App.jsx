import React, { Suspense, lazy, useLayoutEffect } from 'react';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ScrollRobot from './components/ScrollRobot';
import FrameScrollAnimation from './components/FrameScrollAnimation';

// Lazy load non-critical sections for performance
const About = lazy(() => import('./components/About'));
const Services = lazy(() => import('./components/Services'));
const Projects = lazy(() => import('./components/Projects'));
const Achievements = lazy(() => import('./components/Achievements'));
const LatestPosts = lazy(() => import('./components/LatestPosts'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  useLayoutEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${window.location.search}`,
      );
    }

    window.scrollTo(0, 0);

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <FrameScrollAnimation frameCount={240} />

      <Suspense fallback={<div className="h-screen bg-black" />}>
        <About />
        <Projects />
        <Services />
        <Achievements />
        <LatestPosts />
        <Contact />
        <Footer />
      </Suspense>
      <ScrollRobot />
    </>
  );
}

export default App;
