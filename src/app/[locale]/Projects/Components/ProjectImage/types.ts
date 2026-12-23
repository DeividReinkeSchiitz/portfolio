import type { ProjectImageCrop } from "../../types";

export interface ProjectImageProps {
  src: string;
  alt: string;
  sizes: string;
  crop?: ProjectImageCrop;
}
