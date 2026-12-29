"use client";

import { useEffect } from "react";

export function ImageShield() {
  useEffect(() => {
    const preventContext = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.tagName === "IMG") {
        e.preventDefault();
      }
    };

    const preventDrag = (e: DragEvent) => {
      if ((e.target as HTMLElement)?.tagName === "IMG") {
        e.preventDefault();
      }
    };

    const preventKeys = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (
        e.key === "F12" ||
        ((e.metaKey || e.ctrlKey) && e.shiftKey && ["i", "j", "c"].includes(key)) ||
        ((e.metaKey || e.ctrlKey) && ["s", "u"].includes(key))
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", preventContext);
    document.addEventListener("dragstart", preventDrag);
    document.addEventListener("keydown", preventKeys);
    return () => {
      document.removeEventListener("contextmenu", preventContext);
      document.removeEventListener("dragstart", preventDrag);
      document.removeEventListener("keydown", preventKeys);
    };
  }, []);

  return (
    <style jsx global>{`
      img {
        -webkit-user-select: none;
        user-select: none;
        -webkit-touch-callout: none;
      }
    `}</style>
  );
}
