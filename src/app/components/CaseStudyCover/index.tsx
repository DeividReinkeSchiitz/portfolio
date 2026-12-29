import Image from "next/image";
import { useTranslation } from "@/services/i18n";
import { messages } from "@/app/[locale]/Projects/int6/language";
import type { ShowcaseProject } from "@/app/[locale]/Projects/types";

interface CaseStudyCoverProps {
  project: Pick<ShowcaseProject, "id" | "name" | "cover" | "coverCrop" | "card" | "color">;
  variant?: "card" | "thumbnail";
}

const PrayerReminders = () => (
  <>
    <g transform="rotate(6 232 155) translate(161 94) scale(1.54)">
      <g stroke="var(--theme-card-ink)" strokeWidth="2.4" strokeLinejoin="round">
        <rect x="7" y="17" width="77" height="61" rx="7" fill="#80b8a2" />
        <rect x="7" y="12" width="77" height="61" rx="7" fill="#fff9ec" />
        <path d="M7 29V19Q7 12 14 12H77Q84 12 84 19V29Z" fill="#ff8568" />
        <path d="M21 7v12M38 7v12M55 7v12M72 7v12" strokeLinecap="round" strokeWidth="4.7" />
        <g stroke="#518078" strokeWidth="1.5" fill="none">
          <path d="M16 37h58v28H16zM16 51h58M31 37v28M46 37v28M61 37v28" />
          <path fill="var(--theme-accent)" d="M31 37h15v14H31z" />
        </g>
        <circle cx="72" cy="60" r="22.5" fill="#fff7e9" />
        <path d="M72 44v2m0 28v2m-16-16h2m28 0h2" strokeLinecap="round" />
        <path d="M72 48v12l-9 6" fill="none" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="72" cy="60" r="2.9" stroke="none" fill="#db6543" />
      </g>
    </g>
    <g transform="translate(22 0) rotate(10 232 67)" stroke="var(--theme-card-ink)" strokeLinejoin="round" strokeLinecap="round" strokeWidth="3">
      <circle cx="232" cy="67" r="30" fill="#ffbe79" />
      <path d="M219 73c8-8-2-19 13-19s6 11 13 19zM229 78q3 4 6 0M232 50v4M217 56l-3 6M247 56l3 6" fill="none" />
    </g>
  </>
);

const ServiceDocuments = () => {
  const { t } = useTranslation();
  return (
    <g transform="translate(86 29) scale(.735)">
      <defs>
        <clipPath id="ielb-card-slide"><rect width="230" height="128" rx="5" /></clipPath>
      </defs>
      <g transform="translate(32 57) rotate(-8)">
        <rect x="-3" y="-1" width="243" height="140" rx="11" fill="#11152f" />
        <rect x="-6" y="-6" width="242" height="140" rx="10" fill="#fff7eb" stroke="#202143" strokeWidth="3" />
        <g clipPath="url(#ielb-card-slide)">
          <rect width="230" height="128" fill="#ff9c7f" />
          <circle cx="163" cy="57" r="31" fill="#ffdf91" />
          <g fill="none" stroke="#ffedaf" strokeWidth=".8" opacity=".8">
            <circle cx="163" cy="57" r="39" />
            <circle cx="163" cy="57" r="47" />
            <circle cx="163" cy="57" r="55" />
          </g>
          <g stroke="#ffdfa2" strokeWidth="1.8" strokeLinecap="round">
            <path d="M13 55h28m-7-6h35m-18 6h11m132-31h27" />
          </g>
          <path fill="#b65e80" d="M-4 73q31-29 67 0t70 0q67-32 100-18v75H-4Z" />
          <path fill="#624171" d="M70 88q20-23 62-23t68 4q9-13 31-8v68H70Z" />
          <path fill="#25214f" d="M-5 89q62-29 124-3c24-1 37-15 65-14 24-2 36 0 55 11v50H-5Z" />
          <g transform="translate(149 20)">
            <path d="M15 56V30h12v13l22-2v14l-16 2-10 4" fill="#ffda9e" />
            <path d="M27 41l13-12h18l10 13H49l-8-9-14 12Z" fill="#2a244d" />
            <path d="M49 42h14v13H49z" fill="#c7655a" />
            <path d="M27 45v10l22 2V42l-9-9Z" fill="#eb9e73" />
            <path d="M34 56V47a4 4 0 0 1 8 0v9m11-7a2 2 0 0 1 4 0v3h-4zM21 9l-9 25h18z" fill="#282149" />
            <path d="M21 1v14m-5-9h10M21 39v5" stroke="#282149" strokeWidth="2.2" />
            <path d="M35 57q-16 1-9 9t-9 22h20q15-15-3-21t1-10" fill="#ffb56f" />
          </g>
        </g>
        <text x="14" y="108" fill="#fff9e8" fontSize="20" fontWeight="740">{t("projects.illustrations.opening")}</text>
        <path stroke="#ffd37f" strokeWidth="2.4" d="M14 116h25" />
      </g>
      <g transform="translate(141 157) rotate(6)">
        <rect x="2" y="4" width="168" height="96" rx="4" fill="#131531" />
        <rect x="1" y="2" width="169" height="96" rx="3" fill="#d1c7e7" />
        <rect width="167" height="96" rx="3" fill="#fff8eb" stroke="#191b43" strokeWidth="3" />
        <path d="M84 26v70M9 26h149M9 86h149" stroke="#c1b4ad" strokeWidth=".8" />
        <path d="M16 7v14m-5-10h10" fill="none" stroke="#302b61" strokeWidth="2.9" />
        <text x="28" y="18" fontSize="12" fontWeight="770" fill="#27244f">{t("projects.illustrations.service")}</text>
        <path d="M142 8h5v5h-5zm8 0h5v5h-5zm-8 8h5v5h-5zm8 0h4v4h-4" fill="none" stroke="#312a59" strokeWidth="1.7" />
        <path d="M9 46h61" stroke="#ffde92" strokeWidth="7" />
        <path d="M93 46h60" stroke="#aedafa" strokeWidth="7" />
        <path d="M10 36h37M94 36h34" stroke="#343078" strokeWidth="3.4" />
        <path d="M12 46h49M10 53h57M10 59h49M10 65h32M10 75h54M10 81h45M95 46h47M94 53h59M94 59h46M94 65h32M94 75h59M94 81h35" stroke="#564b71" strokeWidth="1.7" />
      </g>
    </g>
  );
};

const InstallationMessages = () => (
  <g fill="#152839" fontWeight="795" strokeLinejoin="round">
    <g transform="translate(150 76) rotate(-5)" lang="pt-BR">
      <path d="M10 3h126q10 0 10 10v35q0 10-10 10h-4l6 14-25-14H10Q0 58 0 48V13Q0 3 10 3" fill="#0d1d2d" />
      <path d="M10 0h125q10 0 10 10v35q0 10-10 10h-4l6 14-25-14H10Q0 55 0 45V10Q0 0 10 0Z" fill="#fff8e9" stroke="#152839" strokeWidth="2.8" />
      <text x="11" y="20" fontSize="13">pt-BR</text>
      <text x="11" y="42" fontSize="15.6">{messages["pt-BR"].finished}</text>
      <path d="m112 15 4 4 9-10m-5 6 4 4 9-10" stroke="#142637" fill="none" strokeWidth="2.2" />
    </g>
    <g transform="translate(170 146) rotate(5)" lang="es">
      <path d="M11 4h124q10 0 10 10v36q0 10-10 10H11Q0 60 0 50V14Q0 4 11 4" fill="#0d1d2d" />
      <path d="M10 0h4l-6-14L34 0h100q10 0 10 10v36q0 10-10 10H10Q0 56 0 46V10Q0 0 10 0Z" fill="var(--theme-accent)" stroke="#152839" strokeWidth="2.8" />
      <text x="11" y="20" fontSize="13">es</text>
      <text x="11" y="42" fontSize="15.6">{messages.es.finished}</text>
      <path d="m110 15 4 4 9-10m-5 6 4 4 9-10" stroke="#142637" fill="none" strokeWidth="2.2" />
    </g>
  </g>
);

function CaseStudyCover({ project, variant = "card" }: CaseStudyCoverProps) {
  // Derived/Memoized
  const { cover, coverCrop: crop, card, color, id } = project;
  const thumbnail = variant === "thumbnail";

  // Render
  if (!cover || !crop) return null;

  return (
    <div
      className={`relative aspect-[33/25] shrink-0 overflow-hidden border-[var(--theme-border)] ${
        thumbnail
          ? "rounded-xl border shadow-[2px_2px_0_var(--theme-card-ink)]"
          : "border-b min-[512px]:max-md:aspect-auto min-[512px]:max-md:w-[43%] min-[512px]:max-md:border-b-0 min-[512px]:max-md:border-r"
      }`}
      style={{ backgroundColor: color }}
    >
      <div
        className={`absolute left-[10%] top-[11%] aspect-[1/2] w-[55%] overflow-hidden shadow-[3px_4px_0_#182533b0] ${
          thumbnail ? "" : "min-[512px]:max-md:left-[8%] min-[512px]:max-md:top-[8%] min-[512px]:max-md:w-[65%]"
        }`}
        style={{ borderRadius: "14.8% 14.8% 0 0 / 7.4% 7.4% 0 0" }}
      >
        <Image
          src={cover}
          alt={card?.coverAlt ?? project.name}
          width={crop.sourceWidth}
          height={crop.sourceHeight}
          loading="eager"
          unoptimized
          className="absolute h-auto max-w-none"
          style={{
            width: `${100 * crop.sourceWidth / crop.width}%`,
            left: `${-100 * crop.left / crop.width}%`,
            // The phone frame is twice as tall as it is wide.
            top: `${-100 * crop.top / (2 * crop.width)}%`,
          }}
        />
      </div>
      <svg
        viewBox="0 0 330 250"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full ${thumbnail ? "" : "min-[512px]:max-md:top-[6%]"}`}
      >
        {id === "capela" && <PrayerReminders />}
        {id === "ielb-plus" && <ServiceDocuments />}
        {id === "int6" && <InstallationMessages />}
      </svg>
    </div>
  );
}

export default CaseStudyCover;
