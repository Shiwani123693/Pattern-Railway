import React, { useEffect, useMemo, useRef, useState } from "react";
import { LEVELS, pieceId } from "./levels";
import "../puzzle.css";
import TrainCanvas from "./TrainCanvas";
  import logo from "../assets/puzzle-2.jpg";


function PieceGlyph({ piece }) {
   if (!piece) return null;
  switch (piece.kind) {
    case "direction":
      return <span className="glyph">{piece.glyph}</span>;
    case "color":
      return <span className="swatch" style={{ background: piece.color }} />;
    case "shape":
      return <span className="glyph">{piece.glyph}</span>;
    case "rotation":
      return (
        <span className="glyph rotor" style={{ transform: `rotate(${piece.deg}deg)` }}>
          ➤
        </span>
      );
    case "mixed":
      return (
        <span className="glyph" style={{ color: piece.color }}>
          {piece.glyph}
        </span>
      );
    default:
      return null;
  }
}


function Sleeper({ index, piece, status, isSelected, onSelect, onDrop }) {
  const filled = status === "correct";
  const classes = [
    "sleeper",
    filled ? "sleeper--filled" : "sleeper--empty",
    status === "wrong" ? "sleeper--wrong" : "",
    isSelected ? "sleeper--selected" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="sleeper-col">
      <button
        type="button"
        className={classes}
        onClick={() => !filled && onSelect(index)}
        onDragOver={(e) => !filled && e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (filled) return;
          const raw = e.dataTransfer.getData("text/piece");
          if (raw) onDrop(index, JSON.parse(raw));
        }}
        aria-label={filled ? `Track piece ${index + 1}: ${piece?.label}` : `Empty track slot ${index + 1}`}
      >
        {filled ? <PieceGlyph piece={piece} /> : <span className="slot-dash">?</span>}
      </button>
      <div className="rail-tie" />
    </div>
  );
}


function PalettePiece({ piece, onPick, disabled }) {
   return (
    <button
      type="button"
      className="palette-piece"
      draggable
      onDragStart={(e) => e.dataTransfer.setData("text/piece", JSON.stringify(piece))}
      onClick={() => onPick(piece)}
      disabled={disabled}
      title={piece.label}
    >
      <PieceGlyph piece={piece} />
      <span className="palette-label">{piece.label}</span>
    </button>
  );
}


// Only this component is exported
export default function PuzzleGame() {
     console.log("LEVELS:", LEVELS);

const [levelIndex, setLevelIndex] = useState(0);
  const [placements, setPlacements] = useState({});
  const [status, setStatus] = useState({});
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [solved, setSolved] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [trainProgress, setTrainProgress] = useState(0);
  const [completedLevels, setCompletedLevels] = useState(() => new Set());
  const [toast, setToast] = useState(null);
  const timeouts = useRef([]);

  const level = LEVELS[levelIndex];

  const initLevel = (idx) => {
    const lvl = LEVELS[idx];
    const p = {};
    const s = {};
    lvl.track.forEach((piece, i) => {
      if (lvl.missingIndices.includes(i)) {
        p[i] = null;
        s[i] = "empty";
      } else {
        p[i] = piece;
        s[i] = "correct";
      }
    });
    setPlacements(p);
    setStatus(s);
    setSelectedSlot(null);
    setSolved(false);
    setCelebrate(false);
    setTrainProgress(0);
    setToast(null);
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
  };

  useEffect(() => {
    initLevel(levelIndex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [levelIndex]);

  const remaining = useMemo(
    () => level.missingIndices.filter((i) => status[i] !== "correct").length,
    [level, status]
  );

  function handlePlace(idx, piece) {
    if (solved) return;
    if (status[idx] && status[idx] === "correct") return;

    const correctPiece = level.track[idx];
    const isRight = pieceId(piece) === pieceId(correctPiece);

    if (isRight) {
      setPlacements((prev) => ({ ...prev, [idx]: correctPiece }));
      setStatus((prev) => {
        const next = { ...prev, [idx]: "correct" };
        const stillMissing = level.missingIndices.some((i) => next[i] !== "correct");
        if (!stillMissing) {
          setSolved(true);
          setCompletedLevels((prevSet) => new Set(prevSet).add(levelIndex));
        }
        return next;
      });
      setSelectedSlot(null);
      setToast({ type: "good", msg: "Correct — bolted into place." });
    } else {
      setStatus((prev) => ({ ...prev, [idx]: "wrong" }));
      setToast({ type: "bad", msg: "That piece breaks the pattern." });
      const t = setTimeout(() => {
        setStatus((prev) => (prev[idx] === "wrong" ? { ...prev, [idx]: "empty" } : prev));
      }, 650);
      timeouts.current.push(t);
    }
    const t2 = setTimeout(() => setToast(null), 1400);
    timeouts.current.push(t2);
  }

  // Drive the train once solved
  useEffect(() => {
    if (!solved) return;
    const raf = requestAnimationFrame(() => setTrainProgress(100));
    const total = 900 + level.track.length * 160;
    const t = setTimeout(() => setCelebrate(true), total);
    timeouts.current.push(t);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solved]);

  const isLast = levelIndex === LEVELS.length - 1;

  function goNext() {
    setLevelIndex((i) => (i + 1) % LEVELS.length);
  }
  function restart() {
    initLevel(levelIndex);
  }

  const trackLen = level.track.length;
  const trainDuration = 0.9 + trackLen * 0.16;


 

   return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark" style={{ fontSize:100 , margin:4 }}><img src={logo} style={{height:100}}/></span>
          <div style={{  marginLeft:4 }}>
            <h1  style={{fontSize:70 , color:"#C8A96B" }}> Pattern Railway</h1>
            <p className="tagline" style={{color:"#8b7549" , fontSize:30}}>Read the pattern. Repair the line. Send the train home.</p>
          </div>
          {/* RIGHT SIDE 3D TRAIN */}
                    <div className="col-md-5 d-none d-md-block pe-4">
                      <TrainCanvas />
                    </div>
        </div>
        <div className="level-dots" aria-label="Level progress">
          {LEVELS.map((l, i) => (
            <button
              key={l.id}
              className={[
                "dot",
                i === levelIndex ? "dot--active" : "",
                completedLevels.has(i) ? "dot--done" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => setLevelIndex(i)}
              title={`${l.id}. ${l.title}`}
              aria-label={`Go to level ${l.id}: ${l.title}`}
            />
          ))}
        </div>
      </header>

      <main className="board">
        <section className="level-card">
          <div className="level-card__meta" >
            <span className="eyebrow">Level {level.id} of {LEVELS.length} · {level.subtitle}</span>
            <h2>{level.title}</h2>
            <p>{level.description}</p>
          </div>
          <div className="level-card__status" >
            {solved ? (
              <span className="pill pill--good">Track repaired ✓</span>
            ) : (
              <span className="pill" >{remaining} piece{remaining === 1 ? "" : "s"} missing</span>
            )}
          </div>
        </section>

        <section className="track-stage" aria-label="Railway track">
          <div className="station station--start" >
            <span className="station-icon" style={{fontSize:80}}>🚉</span>
            <span className="station-label" style={{fontSize:20}}>Start</span>
          </div>

          <div className="track-scroll" >
            <div className="rail-line" />
            <div
              className="train"
              style={{
                left: `calc(${trainProgress}% )`,
                transitionDuration: `${trainDuration}s`,
              }}
              aria-hidden="true"
            >
              🚂
            </div>
            <div className="sleeper-row" style={{ "--count": trackLen }}>
              {level.track.map((_, i) => (
                <Sleeper
                  key={i}
                  index={i}
                  piece={placements[i]}
                  status={status[i]}
                  isSelected={selectedSlot === i}
                  onSelect={setSelectedSlot}
                  onDrop={handlePlace}
                />
              ))}
            </div>
          </div>

          <div className="station station--end">
            <span className="station-icon" style={{fontSize:80}}>🏁</span>
            <span className="station-label"style={{fontSize:20}}>Destination</span>
          </div>
        </section>

        <section className="palette" aria-label="Available track pieces">
          <p className="palette-hint" style={{fontSize:25}}>
            {selectedSlot === null
              ? "Tap an empty slot on the track, then tap the matching piece below — or drag a piece straight onto a slot."
              : "Now tap (or drag) the piece that continues the pattern."}
          </p>
          <div className="palette-row" style={{fontSize:50}}>
            {level.palette.map((piece) => (
              <PalettePiece
                key={pieceId(piece)}
                piece={piece}
                disabled={solved}
                onPick={(p) => {
                  if (selectedSlot !== null) handlePlace(selectedSlot, p);
                }}
              />
            ))}
          </div>
        </section>

        <section className="controls" >
          <button className="btn btn--ghost" onClick={restart}  style={{fontSize:25 , color:"#7b622f" }}>
            ↺ Restart Level
          </button>
          <button className="btn btn--primary" onClick={goNext} disabled={!solved}  style={{fontSize:25 , color:"#796233" }}>
            {isLast ? "Play Again ↺" : "Next Level →"}
          </button>
        </section>
      </main>

      {toast && (
        <div className={`toast toast--${toast.type}`} role="status">
          {toast.msg}
        </div>
      )}

      {celebrate && (
        <div className="overlay" role="dialog" aria-label="Level complete">
          <div className="overlay-card">
            <span className="overlay-icon">🚂💨</span>
            <h3>Line clear — the train has arrived!</h3>
            <p>
              {level.title} is repaired. {isLast ? "You've cleared every line on the map." : "Ready for the next stretch of track?"}
            </p>
            <div className="overlay-actions">
              <button className="btn btn--ghost" onClick={restart}>
                Replay this level
              </button>
              <button className="btn btn--primary" onClick={goNext}>
                {isLast ? "Back to Level 1" : "Next Level →"}
              </button>
            </div>
          </div>
        </div>
      )}

    
    </div>
  );
}
