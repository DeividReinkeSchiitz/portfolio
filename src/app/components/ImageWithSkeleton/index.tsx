"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

const ImageWithSkeleton = ({ alt, onLoad, onError, ...imageProps }: ImageProps) => {
  // State Hooks
  const [isLoading, setIsLoading] = useState(true);

  // Callbacks
  const handleLoad: NonNullable<ImageProps["onLoad"]> = (event) => {
    setIsLoading(false);
    onLoad?.(event);
  };

  const handleError: NonNullable<ImageProps["onError"]> = (event) => {
    setIsLoading(false);
    onError?.(event);
  };

  // Render
  return (
    <>
      {isLoading && (
        <div aria-hidden="true" className="absolute inset-0 bg-[var(--theme-card-muted)] opacity-10 motion-safe:animate-pulse" />
      )}
      <Image {...imageProps} alt={alt} onLoad={handleLoad} onError={handleError} />
    </>
  );
};

export default ImageWithSkeleton;
