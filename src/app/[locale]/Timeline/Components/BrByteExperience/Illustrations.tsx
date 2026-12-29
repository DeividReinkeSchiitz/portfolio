import type { ReactNode } from "react";

interface IllustrationProps {
  background: string;
  children: ReactNode;
}

function Illustration({ background, children }: IllustrationProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 244 184"
      className="block w-full rounded-[9px] border border-[var(--theme-card-ink)] text-[#122539] shadow-[2px_2px_0_var(--theme-card-ink)] sm:rounded-xl"
      style={{ backgroundColor: background }}
      stroke="currentColor"
      strokeWidth="3.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {children}
    </svg>
  );
}

export function MonitoringIllustration() {
  return (
    <Illustration background="#579cc3">
      <g transform="translate(18 24)">
        <rect x="4" y="5" width="184" height="126" rx="11" fill="currentColor" />
        <rect width="184" height="126" rx="11" fill="#fff9ed" />
        <path d="M0 23V11Q0 0 11 0H173Q184 0 184 11V23Z" fill="#90d8ef" />
        <g fill="currentColor" stroke="none">
          <circle cx="13" cy="12" r="3" />
          <circle cx="24" cy="12" r="3" />
          <circle cx="35" cy="12" r="3" />
        </g>
        <path d="M140 12h30" strokeWidth="3.5" />
        <path d="M0 23h28v103H10Q0 126 0 116Z" fill="#24405c" />
        <rect x="7" y="34" width="14" height="14" rx="3" fill="#ffba69" stroke="none" />
        <path d="M9 59h10M9 70h10M9 81h10" stroke="#cadce3" strokeWidth="3.2" />
        <path d="M42 36h42" strokeWidth="4" />
        <path d="M44 49h123M44 67h123M44 85h123M44 103h123M44 49v54m31-54v54m31-54v54m31-54v54m30-54v54" stroke="#bed0d1" strokeWidth="1.3" />
        <path d="M44 87l15-6 11 6 12-18 11 4 9-17 15 16 10-6 12 7 14-14 14-3V103H44Z" fill="#9ce1db" stroke="none" />
        <path d="M44 87l15-6 11 6 12-18 11 4 9-17 15 16 10-6 12 7 14-14 14-3" stroke="#155767" strokeWidth="3.6" />
        <path d="M45 114h18m11 0h25" stroke="#6a869c" strokeWidth="3.5" />
      </g>
      <g transform="translate(177 110)">
        <path d="m20 23 26 26" stroke="currentColor" strokeWidth="17" />
        <path d="m20 23 26 26" stroke="#ffba69" strokeWidth="10" />
        <circle cy="3" r="34" fill="currentColor" />
        <circle r="34" fill="#ffba69" />
        <circle r="26" fill="#fff9ed" strokeWidth="2.3" />
        <path d="M-23 3h10l5-11 8 23L9-15l6 18h8" stroke="#16586a" strokeWidth="4" />
      </g>
    </Illustration>
  );
}

export function BackendIllustration() {
  return (
    <Illustration background="#396999">
      <g transform="translate(22 25)">
        <rect x="4" y="6" width="150" height="112" rx="10" fill="currentColor" />
        <rect width="150" height="112" rx="10" fill="#183049" />
        <path d="M0 21V10Q0 0 10 0H140Q150 0 150 10V21Z" fill="#fff9ed" />
        <g fill="currentColor" stroke="none">
          <circle cx="12" cy="11" r="2.7" />
          <circle cx="22" cy="11" r="2.7" />
          <circle cx="32" cy="11" r="2.7" />
        </g>
        <path d="M15 34v64" stroke="#56728d" strokeWidth="2" />
        <g strokeWidth="4.6">
          <path d="M27 36h24m27 0h17m-56 38h28M27 96h24" stroke="#ffba69" />
          <path d="M59 36h11M39 49h34m-34 12h15m-3 24h21" stroke="#90d8ef" />
          <path d="M81 49h22M62 61h31m-18 13h26" stroke="#78d9ce" />
        </g>
      </g>
      <g transform="translate(166 68)">
        <path d="M-40 4q3-18 44-18t44 18v66q-4 18-44 18t-44-18Z" fill="currentColor" />
        <path d="M-44 0h88v66c0 22-88 22-88 0Z" fill="#6ecaba" />
        <path d="M-44 0h88v44c0 22-88 22-88 0Z" fill="#78d9ce" />
        <path d="M-44 0h88v22c0 22-88 22-88 0Z" fill="#9ce5d4" />
        <ellipse rx="44" ry="15" fill="#fff9ed" />
        <path d="M-28 -1c10-6 33-7 51-3" stroke="#c4cebf" strokeWidth="3" />
        <path d="M26 23l6-2m-6 24 6-2m-6 24 6-2" strokeWidth="4" />
      </g>
      <g transform="translate(99 130)">
        <path d="M2-29 31-12v34L2 39l-29-17v-34Z" fill="currentColor" />
        <path d="M0-34 29-17v34L0 34l-29-17v-34Z" fill="#ffba69" />
        <path d="M11-11a15 15 0 1 0 0 22" strokeWidth="8" />
      </g>
    </Illustration>
  );
}

export function InfrastructureIllustration() {
  return (
    <Illustration background="#368393">
      <g transform="translate(92 16) rotate(4 62 47)">
        <rect x="3" y="4" width="126" height="86" rx="8" fill="currentColor" />
        <rect width="126" height="86" rx="8" fill="#183049" />
        <path d="M0 18V8Q0 0 8 0H118Q126 0 126 8V18Z" fill="#90d8ef" />
        <path d="M10 9h1m8 0h1m8 0h1" strokeWidth="4.8" />
        <path d="m15 32 10 8-10 8m19 0h18" stroke="#ffba69" strokeWidth="5" />
        <path d="M15 61h29m9 0h35" stroke="#78d9ce" strokeWidth="4" />
        <path d="M15 73h20m10 0h15" stroke="#b6d3e6" strokeWidth="3.5" />
      </g>
      <g transform="translate(17 78)">
        <path d="M4 25 25 3h134l16 22v42q0 6-6 6H9q-5 0-5-6Z" fill="currentColor" />
        <path d="M1 23 19 1h134l17 22v39q0 5-5 5H6Q1 67 1 62Z" fill="#fff9ed" />
        <path d="M1 23 19 1h134l17 22Z" fill="#cedbe2" />
        <path d="M28 8h24m-28 6h23m16-6h18m-23 6h18" strokeWidth="2.5" stroke="#6d8a9e" />
        <rect x="10" y="32" width="111" height="26" rx="3" fill="#4c647b" />
        <g strokeWidth="2.2" fill="#90d8ef">
          <path d="M16 40h16v12H16zm21 0h16v12H37zm21 0h16v12H58zm21 0h16v12H79zm21 0h16v12h-16Z" />
        </g>
        <g fill="#ffba69" strokeWidth="1.7">
          <circle cx="134" cy="40" r="3.8" />
          <circle cx="146" cy="40" r="3.8" />
          <circle cx="158" cy="40" r="3.8" />
        </g>
        <path d="M132 52h25" />
        <path d="M66 58v9q0 19 19 19h100q16 0 16-17V52" stroke="currentColor" strokeWidth="11" />
        <path d="M66 58v9q0 19 19 19h100q16 0 16-17V52" stroke="#ffba69" strokeWidth="6" />
        <path d="M57 41h18v13l-4 7H61l-4-7Z" fill="#ffba69" />
        <path d="M59 49h14m-9 6h4" strokeWidth="2" />
        <g transform="translate(201 52) rotate(8)">
          <path d="M-9-28H9V-8H-9Z" fill="#fff9ed" strokeWidth="2.5" />
          <path d="M-5-25v9m5-9v9m5-9v9" stroke="#af752f" strokeWidth="1.8" />
          <path d="M-11-13H11V2L6 9H-6L-11 2Z" fill="#ffba69" />
          <path d="M-6-7H6M-5-2H5" strokeWidth="2.3" />
        </g>
      </g>
    </Illustration>
  );
}
