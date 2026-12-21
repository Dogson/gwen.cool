import { useCallback, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { Profile } from "./components/Profile";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Footer } from "./components/Footer";

function shouldPlayIntro() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function App() {
  const [playIntro] = useState(shouldPlayIntro);
  const [showIntro, setShowIntro] = useState(playIntro);
  const [sceneReady, setSceneReady] = useState(!playIntro);

  const handleReveal = useCallback(() => setSceneReady(true), []);
  const handleDone = useCallback(() => setShowIntro(false), []);

  return (
    <>
      <div
        aria-hidden
        className="grain-overlay pointer-events-none fixed inset-0 z-[100] opacity-[0.04]"
      />
      <Nav />
      <main>
        <Hero ready={sceneReady} />
        <Profile />
        <Skills />
        <Projects />
      </main>
      <Footer />
      {showIntro && <Intro onReveal={handleReveal} onDone={handleDone} />}
    </>
  );
}
