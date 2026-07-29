import React from "react";
import { FaStar, FaBrain, FaHandPointer, FaPuzzlePiece, FaTrain } from "react-icons/fa";
import "../index.css";
import "../HeroSection.css";
import TrainCanvas from "./TrainCanvas";

import { Link } from "react-router-dom";

const HOW_IT_WORKS = [
  {
    icon: <FaBrain />,
    title: "Read the Pattern",
    desc: "Spot what repeats — a direction, a colour, a shape, or a mix.",
  },
  {
    icon: <FaHandPointer />,
    title: "Tap the Gap",
    desc: "Select an empty slot on the broken track.",
  },
  {
    icon: <FaPuzzlePiece />,
    title: "Match the Piece",
    desc: "Tap or drag the piece that continues the sequence.",
  },
  {
    icon: <FaTrain />,
    title: "Watch it Roll",
    desc: "Every slot correct? The train rides straight to the station.",
  },
];

const PATTERN_TYPES = [
  { label: "Direction", glyph: "↗↘" },
  { label: "Colour", glyph: "●●●" },
  { label: "Shape", glyph: "▲■●" },
  { label: "Rotation", glyph: "⟳" },
  { label: "Symmetry", glyph: "◁▷" },
  { label: "Mixed", glyph: "✦" },
];

const STATS = [
  { value: "6", label: "Levels" },
  { value: "6", label: "Pattern Types" },
  { value: "0s", label: "Loading Delay" },
  { value: "∞", label: "Retries Allowed" },
];

function HeroSection() {
  return (
    <>
   
      <div className="container-fluid page-fluid">
      {/* ---------- HERO ---------- */}
      <div className="row text-center">
        <h1 className="pd-3 mb-3 mt-5 fs-1">
          Ready for Your <br /> Railway Adventure?
        </h1>
        <p className="fs-3">Learn, think, and complete every track!</p>

        <div className="d-flex justify-content-center align-items-center gap-1 rating-row">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="rating-star" />
          ))}
          <span className="rating-text">Loved by young pattern-spotters</span>
        </div>
      </div>

      <div className="row mt-5 d-flex justify-content-center align-items-center">
        <div className="col-12 mt-5 d-flex justify-content-center align-items-center flex-wrap">
          {/* LEFT SIDE 3D TRAIN */}
          <div className="col-md-5 d-none d-md-block pe-4">
            <TrainCanvas />
          </div>

          <div className="hero-card d-flex flex-column justify-content-center align-items-center text-center">
            <div className="box mb-4">Puzzle Express</div>
            <h1 className="fs-1 hero-card-title" style={{fontSize:100}}>Track Builder</h1>

            <div className="d-flex gap-2 flex-wrap justify-content-center mb-2 level-chips mt-2">
              <span className="level-chip">Level 1</span>
              <span className="level-chip level-chip--muted">Learn</span>
              <span className="level-chip level-chip--muted">Observe</span>
              <span className="level-chip level-chip--muted">Solve</span>
            </div>


            <div className="text-center d-flex align-items-center justify-content-center gap-2 mt-3">
              <Link to="/track-builder" style={{ textDecoration: "none" }}>
                <button className="box p-5 start-btn">🚂 Start Learning</button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- STATS STRIP ---------- */}
      <div className="row mt-5">
        <div className="stats-strip d-flex flex-wrap justify-content-center">
          {STATS.map((s) => (
            <div key={s.label} className="stat-item">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- HOW IT WORKS / RULES ---------- */}
      <div className="row mt-5 text-center">
        <span className="section-eyebrow">How to Play</span>
        <h2 className="section-title mb-4">Four steps, every level</h2>
      </div>
      <div className="row g-4 justify-content-center how-it-works-row">
        {HOW_IT_WORKS.map((step, i) => (
          <div className="col-12 col-sm-6 col-lg-3" key={step.title}>
            <div className="step-card">
              <div className="step-number">{i + 1}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- PATTERN TYPES ---------- */}
      <div className="row mt-5 text-center">
        <span className="section-eyebrow">Puzzle Variety</span>
        <h2 className="section-title mb-4">Six pattern types to master</h2>
      </div>
      <div className="row mb-5">
        <div className="d-flex flex-wrap justify-content-center gap-3 pattern-chip-row">
          {PATTERN_TYPES.map((p) => (
            <div className="pattern-chip" key={p.label}>
              <span className="pattern-chip-glyph">{p.glyph}</span>
              <span className="pattern-chip-label">{p.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- BOTTOM CTA ---------- */}
      <div className="row mb-5">
        <div className="bottom-cta d-flex flex-column align-items-center text-center">
          <h2 className="section-title mb-2">Ready to repair your first track?</h2>
          <p className="hero-card-copy mb-3">No sign-up needed — jump straight to Level 1.</p>
          <Link to="/track-builder" style={{ textDecoration: "none" }}>
            <button className="box p-4 start-btn start-btn--outline">Begin the Adventure →</button>
          </Link>
        </div>
      </div>
      </div>
    </>
  );
}

export default HeroSection;