"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "./HeroSection.css";

const DarkVeil = dynamic(() => import("../DarkVeil/DarkVeil"), { ssr: false });

const PHRASES = ["a Software Engineer.", "a Full-Stack Developer."];

function useTypewriter(phrases: string[]) {
  const [state, setState] = useState({
    displayed: "",
    phraseIndex: 0,
    charIndex: 0,
    deleting: false,
  });

  useEffect(() => {
    const { phraseIndex, charIndex, deleting } = state;
    const current = phrases[phraseIndex];

    const next = () => {
      if (!deleting && charIndex < current.length) {
        setState((s) => ({
          ...s,
          charIndex: s.charIndex + 1,
          displayed: current.slice(0, s.charIndex + 1),
        }));
      } else if (!deleting && charIndex === current.length) {
        setState((s) => ({ ...s, deleting: true }));
      } else if (deleting && charIndex > 0) {
        setState((s) => ({
          ...s,
          charIndex: s.charIndex - 1,
          displayed: current.slice(0, s.charIndex - 1),
        }));
      } else {
        setState((s) => ({
          ...s,
          deleting: false,
          phraseIndex: (s.phraseIndex + 1) % phrases.length,
          charIndex: 0,
        }));
      }
    };

    const delay =
      !deleting && charIndex === current.length ? 1800 : deleting ? 35 : 60;
    const timeout = setTimeout(next, delay);
    return () => clearTimeout(timeout);
  }, [state, phrases]);

  return state.displayed;
}

export default function HeroSection() {
  const typed = useTypewriter(PHRASES);
  const [menuOpen, setMenuOpen] = useState(false);

  // lock scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <section className="hero">
      {/* ── WebGL background ── */}
      <div className="hero__bg">
        <DarkVeil
          hueShift={0}
          noiseIntensity={0.018}
          scanlineIntensity={0.08}
          scanlineFrequency={900}
          speed={0.35}
          warpAmount={0.5}
          resolutionScale={1}
        />
      </div>

      {/* ── Mobile nav drawer ── */}
      <div className={`hero__mobile-nav ${menuOpen ? "open" : ""}`}>
        <button
          className="hero__mobile-close"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>
        <Link href="#about" onClick={() => setMenuOpen(false)}>
          About
        </Link>
        <Link href="#work" onClick={() => setMenuOpen(false)}>
          Work
        </Link>
        <Link href="#stack" onClick={() => setMenuOpen(false)}>
          Stack
        </Link>
        <Link href="#contact" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>
      </div>

      {/* ── Navbar ── */}
      <nav className="hero__nav">
        <Link href="/" className="hero__nav-logo">
          Jomar<span>.</span>
        </Link>

        {/* desktop links */}
        <ul className="hero__nav-links">
          <li>
            <Link href="#about">About</Link>
          </li>
          <li>
            <Link href="#work">Work</Link>
          </li>
          <li>
            <Link href="#stack">Stack</Link>
          </li>
          <li>
            <Link href="#contact" className="hero__nav-cta">
              Say hello →
            </Link>
          </li>
        </ul>

        {/* hamburger */}
        <button
          className="hero__hamburger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* ── Split layout ── */}
      <div className="hero__split">
        {/* LEFT — text */}
        <div className="hero__left">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" />
            Available for work · Manila, PH
          </div>

          <h1 className="hero__headline">
            Hello, I&apos;m Jomar Aniñon
            <br />
            <span className="hero__typewriter">
              {typed}
              <span className="hero__cursor" />
            </span>
          </h1>

          <p className="hero__sub">
            Bringing your ideas to life with clean, efficient, and scalable code
            — from pixel-perfect UIs to robust full-stack systems.
          </p>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-value">2+</span>
              <span className="hero__stat-label">Years exp.</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">10+</span>
              <span className="hero__stat-label">Projects</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">∞</span>
              <span className="hero__stat-label">Coffee</span>
            </div>
          </div>
        </div>

        {/* RIGHT — photo */}
        <div className="hero__right">
          <div className="hero__photo-wrap">
            <div className="hero__photo-glow" />
            <Image
              src="/me/me.png"
              alt="Jomar"
              className="hero__photo"
              width={520}
              height={680}
              priority
            />
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="hero__scroll-hint">
        <span className="hero__scroll-line" />
        scroll
      </div>
    </section>
  );
}
