"use client";

import { useEffect, useRef, useState } from "react";
import { avatar } from "@/content";

// Original angular figure used until real cut-out photos are added to
// content.ts (avatar.poses). One pose per menu item.
const BODY = {
  head: "92,20 110,20 122,30 127,46 124,64 112,77 94,79 82,70 76,54 78,36",
  neck: "92,76 110,76 112,94 90,94",
  torso: "66,96 136,94 148,170 134,234 70,236 56,168",
  legL: "72,232 100,232 97,330 94,412 70,412 75,330",
  legR: "102,232 132,230 128,330 134,412 110,412 105,330",
};

const ARMS: string[][] = [
  // 0 research: hand to chin, thinking
  ["66,98 52,104 40,180 44,242 58,242 58,180 70,130", "136,96 154,104 152,160 140,162 132,120", "152,150 140,160 108,78 120,70"],
  // 1 experience: arms folded, confident
  ["66,98 50,110 54,190 120,176 118,162 68,170 70,130", "136,96 152,110 150,192 84,186 86,172 134,176 132,130"],
  // 2 projects: pointing up and out
  ["66,98 52,104 40,180 44,242 58,242 58,180 70,130", "136,96 150,94 186,40 198,8 186,4 172,34 132,112"],
  // 3 skills: both hands in pockets, leaning
  ["66,98 48,112 50,196 72,212 76,196 64,180 70,130", "136,96 154,112 152,196 130,212 126,196 138,180 132,130"],
  // 4 contact: reaching toward the viewer
  ["66,98 52,104 40,180 44,242 58,242 58,180 70,130", "136,98 150,100 198,132 196,148 146,130"],
];

const LOOKS = ["look-white", "look-red", "look-ink", "look-white", "look-red"];

function Shape({ pose }: { pose: number }) {
  return (
    <svg viewBox="0 0 200 420" className="fig-svg" aria-hidden="true">
      {Object.values(BODY).map((p) => (
        <polygon key={p} points={p} />
      ))}
      {ARMS[pose].map((p) => (
        <polygon key={p} points={p} />
      ))}
    </svg>
  );
}

export default function Figure({ index }: { index: number }) {
  // `shown` lags `index` so the pose swaps while the figure is edge-on.
  const [shown, setShown] = useState(index);
  const [spin, setSpin] = useState(0);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const t = window.setTimeout(() => setShown(index), 0);
      return () => clearTimeout(t);
    }
    const t0 = window.setTimeout(() => setSpin((s) => s + 1), 0);
    const t1 = window.setTimeout(() => setShown(index), 130);
    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
    };
  }, [index]);

  const photo = avatar.poses[shown];

  return (
    <div className={`figure ${LOOKS[shown % LOOKS.length]}`} aria-hidden="true">
      <div className="fig-flash" key={`f${spin}`} />
      <div className="fig-lines" key={`l${spin}`} />
      <div className="fig-spin" key={`s${spin}`}>
        <div className="fig-echo">{photo ? <span className="fig-photo" style={{ "--src": `url(${photo})` } as React.CSSProperties} /> : <Shape pose={shown} />}</div>
        <div className="fig-main">{photo ? <span className="fig-photo" style={{ "--src": `url(${photo})` } as React.CSSProperties} /> : <Shape pose={shown} />}</div>
      </div>
    </div>
  );
}
