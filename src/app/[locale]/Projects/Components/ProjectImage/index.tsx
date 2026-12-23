import ImageWithSkeleton from "@/app/components/ImageWithSkeleton";
import type { ProjectImageProps } from "./types";

const ProjectImage = ({ src, alt, sizes, crop }: ProjectImageProps) => {
  if (!crop) {
    return <ImageWithSkeleton src={src} alt={alt} sizes={sizes} fill className="object-contain p-4" />;
  }

  // Derived/Memorized
  const { sourceWidth, sourceHeight, left, top, width, height, topRadius } = crop;
  const cornerRadius = `${100 * topRadius / width}% ${100 * topRadius / height}%`;

  // Render
  return (
    <div className="absolute inset-4 grid place-items-center [container-type:size]">
      <div
        className="relative overflow-hidden"
        style={{
          width: `min(100cqw, ${100 * width / height}cqh)`,
          aspectRatio: `${width} / ${height}`,
          borderTopLeftRadius: cornerRadius,
          borderTopRightRadius: cornerRadius,
        }}
      >
        <ImageWithSkeleton
          src={src}
          alt={alt}
          width={sourceWidth}
          height={sourceHeight}
          loading="eager"
          unoptimized
          className="absolute max-w-none"
          style={{
            width: `${100 * sourceWidth / width}%`,
            height: `${100 * sourceHeight / height}%`,
            left: `${-100 * left / width}%`,
            top: `${-100 * top / height}%`,
          }}
        />
      </div>
    </div>
  );
};

export default ProjectImage;
