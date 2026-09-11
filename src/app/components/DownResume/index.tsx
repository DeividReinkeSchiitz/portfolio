"use client";
import Image from "next/image";
import ReactGA from "react-ga4";

import Text from "@/app/components/Text";
import { RESUME_DOWNLOAD_PATH } from "./constants";
import type { DownResumeProps } from "./types";

const DownResume = ({ className }: DownResumeProps) => {
  // Callbacks
  const handleDownload = () => {
    ReactGA.event({
      category: "Resume",
      action: "Download",
      label: "Resume Download",
    });
  };

  // Render
  return (
    <a
      className={`flex items-center justify-center ${className ?? ""}
            hover:cursor-pointer hover:underline`}
      href={RESUME_DOWNLOAD_PATH}
      download
      onClick={handleDownload}
    >
      <Image
        src="/download.svg"
        alt="Download Resume"
        width={6}
        height={6}
        className="w-6 h-6 md:w-7 md:h-7"
      />
      <Text className="mt-1.5 ml-2 sm:text-xl">Download Resume</Text>
    </a>
  );
};

export default DownResume;
