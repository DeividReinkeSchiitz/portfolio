const Halo = () => (
  <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" aria-hidden>
    <g opacity=".5">
      <circle cx="300" cy="300" r="275" />
      <circle cx="300" cy="300" r="264" />
      <circle cx="300" cy="300" r="218" />
      {Array.from({ length: 96 }, (_, index) => (
        <path
          key={index}
          d={index % 4 === 0 ? "M300 36V132" : "M300 54V82"}
          transform={`rotate(${index * 3.75} 300 300)`}
        />
      ))}
    </g>
    <g fill="currentColor" stroke="none">
      <path d="M92 56Q93 81 109 82Q93 83 92 108Q91 83 75 82Q91 81 92 56" />
      <path d="M531 106Q532 132 548 133Q532 134 531 160Q530 134 514 133Q530 132 531 106" />
      <path d="M46 347Q47 364 57 365Q47 366 46 383Q45 366 35 365Q45 364 46 347" />
    </g>
  </svg>
);

export default Halo;
