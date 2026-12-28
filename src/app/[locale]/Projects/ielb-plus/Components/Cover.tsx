import type { ShowcaseProject } from "../../types";

const Cover = ({ project, service, opening }: {
  project: ShowcaseProject;
  service: string;
  opening: string;
}) => {
  const { cover, coverCrop: crop } = project;
  return (
    <svg viewBox="0 0 580 494" overflow="visible" role="img" aria-label={project.card?.coverAlt ?? project.name}
      fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      {cover && crop && (
        <g transform="translate(54 60) rotate(-7 138 270)">
          <clipPath id="ielb-phone"><rect width={crop.width} height={crop.width * 2.08} rx="42" /></clipPath>
          <rect x="5" y="6" width={crop.width} height={crop.width * 2.08} rx="42" fill="var(--ink)" />
          <image href={cover} x={-crop.left} y={-crop.top} width={crop.sourceWidth} height={crop.sourceHeight}
            clipPath="url(#ielb-phone)" />
        </g>
      )}
      <g transform="translate(232 76) rotate(7 152 88)">
        <rect x="5" y="7" width="310" height="185" rx="12" fill="var(--ink)" />
        <rect width="310" height="185" rx="12" fill="var(--paper)" />
        <clipPath id="ielb-slide"><rect x="10" y="10" width="290" height="165" rx="5" /></clipPath>
        <g clipPath="url(#ielb-slide)" strokeWidth="3">
          <rect x="10" y="10" width="290" height="165" fill="var(--illustration-fill)" stroke="none" />
          <circle cx="103" cy="82" r="43" fill="var(--gold)" />
          <path d="M0 83Q45 58 135 89T315 78V181H0Z" fill="var(--paper)" />
          <path d="M0 121Q59 73 156 104T310 92V181H0Z" fill="var(--project-color)" />
          <path d="M175 112V64h24v48m-28-48 16-32 16 32Z" fill="var(--paper)" />
          <path d="M187 24v16m-6-10h12m-6 43v12" />
          <path d="m192 88 29-31h31l33 31h-34l-30-27-29 27Z" fill="var(--project-color)" />
          <path d="M192 117V88l29-29 30 29v29Z" fill="var(--paper)" />
          <path d="M251 88h30v29h-30ZM213 117v-16a8 8 0 0 1 16 0v16" fill="var(--gold)" />
          <path d="M221 73v14m-5-9h10m40 20v9" />
          <path d="M0 124Q72 98 139 119T310 110V180H0Z" fill="var(--ink)" />
          <path d="M218 118q-31 20-8 28t-23 36h62q29-30-12-41t-6-23Z" fill="var(--gold)" />
          <text x="25" y="151" stroke="none" fill="var(--paper)" fontSize="23" fontWeight="800">{opening}</text>
        </g>
      </g>
      <g transform="translate(198 280) rotate(-5 158 90)">
        <rect x="5" y="6" width="320" height="182" rx="5" fill="var(--ink)" />
        <rect width="320" height="182" rx="5" fill="var(--paper)" />
        <path d="M160 0v182M14 52h292M14 164h292" strokeWidth="1.5" stroke="var(--line)" />
        <path d="M29 14v25m-9-17h18" stroke="var(--project-color)" />
        <text x="50" y="33" fontSize="18" fontWeight="800" fill="var(--ink)" stroke="none">{service}</text>
        <path d="M273 14h10v10h-10zm17 0h10v10h-10zm-17 17h10v10h-10zm17 0h3v5h7v5" strokeWidth="3" />
        {[18, 177].map((x, i) => (
          <g key={x} transform={`translate(${x} 67)`}>
            <path d="M0 0h57" stroke="var(--project-color)" strokeWidth="6" />
            <path d="M0 17h119" stroke={i ? "var(--illustration-fill)" : "var(--gold)"} strokeWidth="12" />
            {[93, 119, 87, 106, 75, 99, 114].map((width, line) => (
              <path key={line} d={`M2 ${17 + line * 10 + (line > 3 ? 5 : 0)}h${width}`} strokeWidth="2.5" />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
};

export default Cover;
