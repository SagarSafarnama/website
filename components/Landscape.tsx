"use client";

import { useEffect } from "react";
import { applySky } from "@/lib/sky";

// Fixed positions (not Math.random) so server and browser HTML match.
const stars = Array.from({ length: 90 }, (_, i) => ({
  left: `${(i * 61.8) % 100}%`,
  top: `${(i * 37.3 + (i % 7) * 3) % 62}%`,
  size: 1 + (i % 3),
  delay: `${(i % 11) * 0.37}s`,
}));

function Pine({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-6" width="6" height="12" fill="#6b4226" />
      <path d="M0-52 16-26H9L22-4H-22L-9-26H-16Z" fill="#23663a" />
    </g>
  );
}

export default function Landscape() {
  useEffect(() => {
    applySky();
    const timer = setInterval(applySky, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="scene" aria-hidden="true">
      <div className="stars">
        {stars.map((s, i) => (
          <span key={i} style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }} />
        ))}
      </div>
      <div className="orb" />
      <div className="cloud cloud-1" />
      <div className="cloud cloud-2" />
      <div className="cloud cloud-3" />

      <svg className="land" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice">
        {/* far mountains */}
        <path d="M0 270 120 170 230 250 370 130 520 260 680 190 830 270 990 140 1150 250 1290 180 1440 260V560H0Z" fill="#8fb8c4" />

        {/* left plateau: flat grass top, rocky cliff */}
        <path d="M0 215H300L345 232 372 330 430 420H0Z" fill="#a9845f" />
        <path d="M60 240l12 120M140 235l-6 150M225 242l14 110M305 248l22 130" stroke="#86643f" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M0 196H296Q342 200 352 232Q325 248 300 232Q270 256 236 234Q200 252 165 233Q130 254 92 232Q55 250 0 236Z" fill="#5fae45" />

        {/* right plateau */}
        <path d="M1010 420 1070 330 1098 250 1150 232H1440V420Z" fill="#a9845f" />
        <path d="M1140 258l-20 110M1225 250l8 130M1310 255l-10 115M1390 250l12 125" stroke="#86643f" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M1092 250Q1100 214 1150 214H1440V254Q1400 268 1365 250Q1330 272 1292 250Q1255 268 1218 252Q1180 274 1145 250Q1115 266 1092 250Z" fill="#69b84b" />

        {/* rolling meadow */}
        <path d="M0 370Q220 300 470 365T960 350T1440 340V560H0Z" fill="#7cc653" />
        <path d="M0 450Q300 385 640 440T1440 420V560H0Z" fill="#54a83f" />
        <path d="M0 515Q360 465 760 510T1440 495V560H0Z" fill="#3c8a34" />
        <path d="M720 372Q650 405 735 440T640 560H800Q735 480 800 448T740 372Z" fill="#e8cf96" />

        <Pine x={55} y={196} s={1} />
        <Pine x={95} y={198} s={0.7} />
        <Pine x={1340} y={214} s={1.1} />
        <Pine x={1385} y={216} s={0.8} />
        <Pine x={180} y={440} s={1.5} />
        <Pine x={232} y={448} s={1.1} />
        <Pine x={1230} y={425} s={1.6} />
        <Pine x={1290} y={432} s={1.1} />

        {[90, 310, 420, 560, 880, 1010, 1120, 1360].map((x, i) => (
          <g key={x} transform={`translate(${x} ${500 + (i % 3) * 16})`}>
            <circle r="6" fill={i % 2 ? "#fff6c9" : "#ffb3c7"} />
            <circle r="2" fill="#e0962d" />
          </g>
        ))}
      </svg>
    </div>
  );
}
