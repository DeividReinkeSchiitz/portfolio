"use client";

import { useEffect } from "react";
import ReactGA from "react-ga4";
import { usePathname } from "next/navigation";

const TRACKING_ID = "G-NKTQ32HPT2";

function Gtag() {
  const currentPath = usePathname();

  useEffect(() => {
    ReactGA.initialize(TRACKING_ID, { gtagOptions: { send_page_view: false } });
  }, []);

  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: currentPath,
      title: document.title,
    });
  }, [currentPath]);

  return null;
}

export default Gtag;
