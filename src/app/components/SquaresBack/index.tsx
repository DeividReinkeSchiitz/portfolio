"use client";

import { useEffect, useRef } from "react";
import styles from "./styles.module.css";

const SquaresBack = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const squareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    const square = squareRef.current;
    const surface = grid?.parentElement;
    if (!grid || !square || !surface) return;

    const highlightSquare = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const { left, top } = grid.getBoundingClientRect();
      const { width: size } = square.getBoundingClientRect();
      const x = Math.floor((event.clientX - left) / size) * size;
      const y = Math.floor((event.clientY - top) / size) * size;

      square.style.transform = `translate(${x}px, ${y}px)`;
      square.classList.add(styles.highlighted);
    };
    const clearHighlight = () => square.classList.remove(styles.highlighted);

    surface.addEventListener("pointermove", highlightSquare);
    surface.addEventListener("pointerleave", clearHighlight);
    return () => {
      surface.removeEventListener("pointermove", highlightSquare);
      surface.removeEventListener("pointerleave", clearHighlight);
    };
  }, []);

  return (
    <div ref={gridRef} className={styles.grid} aria-hidden="true">
      <div ref={squareRef} className={styles.square} />
    </div>
  );
};

export default SquaresBack;
