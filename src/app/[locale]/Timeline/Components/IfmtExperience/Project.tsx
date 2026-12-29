import Image from "next/image";
import { Trans } from "react-i18next";
import { useTranslation } from "@/services/i18n";
import type { IfmtProject } from "../../projects";
import Contribution from "../ExperienceCard/Contribution";
import { AlarmIcon, DownloadIcon, UsbIcon } from "./Illustrations";
import { MobileScreens, SerialFlow } from "./ProjectFigures";

const covers = {
  "pill-dispenser": {
    color: "#25759b", ink: "#125272", background: "bg-[#93cde3]",
    src: "/ifmt/pill-dispenser.webp", Icon: AlarmIcon,
  },
  qacademic: {
    color: "#178259", ink: "#125a41", background: "bg-[#96dfb4]",
    src: "/ifmt/qacademic.webp", Icon: DownloadIcon,
  },
  comportc: {
    color: "#6a58bd", ink: "#514296", background: "bg-[#bbb1f2]",
    src: "/comportc.png", Icon: UsbIcon,
  },
};

interface ProjectProps {
  project: IfmtProject;
}

export default function Project({ project }: ProjectProps) {
  // Translation
  const { t } = useTranslation();

  // Derived/Memoized
  const { id, name, href } = project;
  const { color, ink, background, src, Icon } = covers[id];

  // Render
  return (
    <Contribution
      detailsId={`ifmt-${id}`}
      name={name}
      venue={t(`timeline.ifmt.${id}.venue`)}
      context={t(`timeline.ifmt.${id}.context`)}
      color={color}
      ink={ink}
      cover={
        <div
          aria-hidden
          className={`
            relative aspect-[244/184] overflow-hidden rounded-[9px] border border-current
            shadow-[2px_2px_0_currentColor] sm:rounded-xl ${background}
          `}
        >
          <Image
            alt=""
            src={src}
            unoptimized
            width={id === "comportc" ? 1003 : 372}
            height={id === "comportc" ? 804 : 265}
            className={id === "comportc"
              ? "absolute left-[10%] top-[9%] w-[77%] rounded border border-current shadow-[1px_2px_0_currentColor]"
              : "absolute left-[1%] top-[4%] h-[92%] w-[94%] object-contain"}
          />
          <Icon />
        </div>
      }
      summary={<Trans i18nKey={`timeline.ifmt.${id}.summary`} />}
      links={[{
        href,
        label: t("timeline.ifmt.code"),
        ariaLabel: t("timeline.ifmt.source", { name }),
        external: true,
      }]}
      detailTitle={t(`timeline.ifmt.${id}.question`)}
    >
      <p><Trans i18nKey={`timeline.ifmt.${id}.description`} /></p>
      {id === "comportc" ? <SerialFlow /> : <MobileScreens projectId={id} />}
    </Contribution>
  );
}
