import { useCallback, useRef, useState } from "react";
import { useSiteMotion } from "./hooks/useSiteMotion";
import { About } from "./components/About";
import { Approach } from "./components/Approach";
import { Capabilities } from "./components/Capabilities";
import { Contact } from "./components/Contact";
import { Cursor } from "./components/Cursor";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Loader } from "./components/Loader";
import { Statement } from "./components/Statement";
import { Ticker } from "./components/Ticker";
import { Work } from "./components/Work";

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const [introDone, setIntroDone] = useState(false);
  const handleIntroDone = useCallback(() => setIntroDone(true), []);

  useSiteMotion(root, handleIntroDone);

  return (
    <div ref={root}>
      <div className="noise" aria-hidden="true" />
      {!introDone && <Loader />}
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Work />
        <Capabilities />
        <Approach />
        <Statement />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
