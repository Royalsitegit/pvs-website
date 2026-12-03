import React from 'react'

/**
 * Neutral unframed cutout placeholder for a complete actuated 3-piece ball valve assembly
 * (switchbox dome + rack-and-pinion actuator + ISO mounting bracket + 3-piece ball valve).
 * Transparent background so the silhouette sits directly on the page and overlaps colour accents.
 */
export function AssemblyCutout({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 540 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Neutral cutout placeholder for an actuated ball valve assembly"
    >
      <defs>
        <linearGradient id="actBody" x1="110" y1="110" x2="430" y2="235" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6E9EE" />
          <stop offset="48%" stopColor="#CFD6DF" />
          <stop offset="100%" stopColor="#B2BCC8" />
        </linearGradient>
        <linearGradient id="actCap" x1="100" y1="115" x2="100" y2="235" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0F2F5" />
          <stop offset="100%" stopColor="#BBC4D0" />
        </linearGradient>
        <linearGradient id="valveMetal" x1="130" y1="300" x2="410" y2="445" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E1E5EB" />
          <stop offset="52%" stopColor="#C4CCD6" />
          <stop offset="100%" stopColor="#9EA8B5" />
        </linearGradient>
        <linearGradient id="valveDark" x1="150" y1="315" x2="150" y2="430" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8C1CC" />
          <stop offset="100%" stopColor="#8994A3" />
        </linearGradient>
        <linearGradient id="switchTop" x1="215" y1="22" x2="325" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBD2DB" />
          <stop offset="100%" stopColor="#949FAD" />
        </linearGradient>
        <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0E1726" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#0E1726" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0E1726" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft grounded studio shadow */}
      <ellipse cx="272" cy="466" rx="185" ry="20" fill="url(#floorShadow)" />

      {/* 1. Limit switchbox + visual indicator dome */}
      <g>
        <path
          d="M236 58C236 37 251 24 270 24C289 24 304 37 304 58H236Z"
          fill="#E8ECF1"
          stroke="#95A0AE"
          strokeWidth="1.5"
        />
        <path d="M270 24C286 24 298 35 301 56H270V24Z" fill="#B8C2CF" opacity="0.55" />
        <rect x="208" y="56" width="124" height="36" rx="6" fill="url(#switchTop)" stroke="#8A95A5" strokeWidth="1.5" />
        <rect x="220" y="92" width="100" height="12" rx="2" fill="#9AA5B4" stroke="#7E8A99" strokeWidth="1.2" />
        {/* Switchbox bolts */}
        <circle cx="222" cy="66" r="4" fill="#EFF2F6" stroke="#7E8A99" strokeWidth="1.2" />
        <circle cx="318" cy="66" r="4" fill="#EFF2F6" stroke="#7E8A99" strokeWidth="1.2" />
        <circle cx="270" cy="66" r="4" fill="#EFF2F6" stroke="#7E8A99" strokeWidth="1.2" />
      </g>

      {/* 2. Pneumatic rack-and-pinion actuator */}
      <g>
        {/* Main extruded body */}
        <rect
          x="108"
          y="108"
          width="324"
          height="128"
          rx="12"
          fill="url(#actBody)"
          stroke="#8B96A6"
          strokeWidth="1.6"
        />
        {/* Extrusion ribs */}
        <line x1="138" y1="126" x2="402" y2="126" stroke="#F4F6F9" strokeWidth="2" opacity="0.8" />
        <line x1="138" y1="216" x2="402" y2="216" stroke="#9AA5B3" strokeWidth="2" opacity="0.7" />
        {/* Left & right end caps */}
        <rect x="74" y="114" width="42" height="116" rx="10" fill="url(#actCap)" stroke="#8590A0" strokeWidth="1.6" />
        <rect x="424" y="114" width="42" height="116" rx="10" fill="url(#actCap)" stroke="#8590A0" strokeWidth="1.6" />
        {/* Cap hex bolts */}
        {[128, 216].map((cy) => (
          <React.Fragment key={cy}>
            <circle cx="94" cy={cy} r="6.5" fill="#F3F5F8" stroke="#7D8898" strokeWidth="1.4" />
            <circle cx="94" cy={cy} r="2.5" fill="#9AA5B3" />
            <circle cx="446" cy={cy} r="6.5" fill="#F3F5F8" stroke="#7D8898" strokeWidth="1.4" />
            <circle cx="446" cy={cy} r="2.5" fill="#9AA5B3" />
          </React.Fragment>
        ))}
        {/* NAMUR solenoid interface & air ports */}
        <rect x="234" y="146" width="72" height="52" rx="4" fill="#C2CAD5" stroke="#8C97A7" strokeWidth="1.2" />
        <circle cx="255" cy="172" r="10" fill="#8C97A7" stroke="#6E7A8B" strokeWidth="1.4" />
        <circle cx="255" cy="172" r="5" fill="#636E7E" />
        <circle cx="285" cy="172" r="10" fill="#8C97A7" stroke="#6E7A8B" strokeWidth="1.4" />
        <circle cx="285" cy="172" r="5" fill="#636E7E" />
        <circle cx="270" cy="156" r="3" fill="#778394" />
        <circle cx="270" cy="188" r="3" fill="#778394" />
      </g>

      {/* 3. Stainless ISO 5211 mounting bracket & coupler */}
      <g>
        <path
          d="M174 236H366V302H346V254H194V302H174V236Z"
          fill="#D3D9E1"
          stroke="#8893A2"
          strokeWidth="1.5"
        />
        {/* Stem coupler */}
        <rect x="252" y="236" width="36" height="66" rx="3" fill="url(#valveDark)" stroke="#7A8696" strokeWidth="1.4" />
        <line x1="262" y1="236" x2="262" y2="302" stroke="#E8ECF1" strokeWidth="2" opacity="0.6" />
        {/* Mounting flange plate */}
        <rect x="196" y="294" width="148" height="14" rx="2" fill="#C4CCD7" stroke="#818D9D" strokeWidth="1.4" />
      </g>

      {/* 4. Three-piece stainless ball valve body */}
      <g>
        {/* Left & right end connectors (threaded / weld ends) */}
        <path
          d="M112 332H170V426H112L98 412V346L112 332Z"
          fill="url(#valveMetal)"
          stroke="#7F8B9B"
          strokeWidth="1.6"
        />
        <path
          d="M370 332H428L442 346V412L428 426H370V332Z"
          fill="url(#valveMetal)"
          stroke="#7F8B9B"
          strokeWidth="1.6"
        />
        {/* Bore recess on left connector (three-quarter perspective cue) */}
        <ellipse cx="106" cy="379" rx="14" ry="30" fill="#8B96A6" stroke="#6E7A8B" strokeWidth="1.4" />
        <ellipse cx="108" cy="379" rx="8" ry="20" fill="#5D6878" />

        {/* Centre body section */}
        <rect
          x="170"
          y="308"
          width="200"
          height="142"
          rx="14"
          fill="url(#valveMetal)"
          stroke="#7B8797"
          strokeWidth="1.6"
        />
        {/* Centre flange joints */}
        <line x1="210" y1="308" x2="210" y2="450" stroke="#8590A0" strokeWidth="1.5" />
        <line x1="330" y1="308" x2="330" y2="450" stroke="#8590A0" strokeWidth="1.5" />
        {/* Cast body highlight */}
        <rect x="218" y="346" width="104" height="66" rx="10" fill="#DBE0E7" stroke="#9AA5B4" strokeWidth="1.2" />

        {/* Four tie-bolts & hex nuts */}
        {[324, 434].map((by) => (
          <g key={by}>
            <rect x="160" y={by - 7} width="220" height="14" rx="4" fill="#B2BCC8" stroke="#788494" strokeWidth="1.3" />
            <rect x="172" y={by - 10} width="24" height="20" rx="3" fill="#E3E7ED" stroke="#758191" strokeWidth="1.4" />
            <rect x="344" y={by - 10} width="24" height="20" rx="3" fill="#E3E7ED" stroke="#758191" strokeWidth="1.4" />
          </g>
        ))}
      </g>
    </svg>
  )
}

/**
 * Neutral unframed cutout placeholder for a manual three-piece ball valve (featured catalogue range).
 */
export function BallValveCutout({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Neutral cutout placeholder for a three-piece stainless ball valve"
    >
      <defs>
        <linearGradient id="bvBody" x1="80" y1="115" x2="340" y2="235" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6E9EE" />
          <stop offset="55%" stopColor="#C8D0DA" />
          <stop offset="100%" stopColor="#A2ACB9" />
        </linearGradient>
        <radialGradient id="bvShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0E1726" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0E1726" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="212" cy="248" rx="140" ry="14" fill="url(#bvShadow)" />

      {/* Wrench lever handle */}
      <path
        d="M196 64H372C380 64 386 70 386 78C386 86 380 92 372 92H212L196 106V64Z"
        fill="#BCC5D1"
        stroke="#7E8A9A"
        strokeWidth="1.5"
      />
      <rect x="278" y="64" width="108" height="28" rx="12" fill="#9AA5B4" stroke="#748091" strokeWidth="1.4" />
      {/* Stem & gland nut */}
      <rect x="192" y="92" width="38" height="36" rx="3" fill="#CFD6DF" stroke="#7E8A9A" strokeWidth="1.5" />
      <rect x="180" y="114" width="62" height="14" rx="2" fill="#B5BFCC" stroke="#7A8696" strokeWidth="1.3" />

      {/* Left & right end pieces */}
      <path d="M70 144H124V222H70L58 210V156L70 144Z" fill="url(#bvBody)" stroke="#7C8898" strokeWidth="1.5" />
      <path d="M298 144H352L364 156V210L352 222H298V144Z" fill="url(#bvBody)" stroke="#7C8898" strokeWidth="1.5" />
      <ellipse cx="64" cy="183" rx="11" ry="25" fill="#8C97A7" stroke="#6E7A8B" strokeWidth="1.3" />
      <ellipse cx="66" cy="183" rx="6" ry="15" fill="#5D6878" />

      {/* Centre body */}
      <rect x="124" y="128" width="174" height="110" rx="12" fill="url(#bvBody)" stroke="#798595" strokeWidth="1.6" />
      <line x1="158" y1="128" x2="158" y2="238" stroke="#8590A0" strokeWidth="1.4" />
      <line x1="264" y1="128" x2="264" y2="238" stroke="#8590A0" strokeWidth="1.4" />

      {/* Tie bolts */}
      {[142, 224].map((y) => (
        <g key={y}>
          <rect x="116" y={y - 6} width="190" height="12" rx="3" fill="#B4BECB" stroke="#798595" strokeWidth="1.2" />
          <rect x="126" y={y - 8} width="20" height="16" rx="2" fill="#E3E7ED" stroke="#758191" strokeWidth="1.3" />
          <rect x="276" y={y - 8} width="20" height="16" rx="2" fill="#E3E7ED" stroke="#758191" strokeWidth="1.3" />
        </g>
      ))}
    </svg>
  )
}
