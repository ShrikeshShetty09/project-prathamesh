"use client";

import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  alt: string;
}

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentImage = images[selectedIndex] ?? images[0];

  return (
    <div className="space-y-4">
      <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-3xl border-2 border-[rgb(var(--saffron))]/30 bg-white p-8 shadow-[0_8px_24px_rgba(255,165,0,0.12)]">
        <img
          src={currentImage}
          alt={alt}
          className="h-full w-full object-contain"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`aspect-square overflow-hidden rounded-xl border-2 bg-white p-2 transition-all ${
                selectedIndex === idx
                  ? "border-[rgb(var(--accent-dark))] ring-2 ring-[rgb(var(--accent))]/30"
                  : "border-border opacity-75 hover:opacity-100"
              }`}
              aria-label={`View image ${idx + 1} of ${alt}`}
            >
              <img
                src={img}
                alt={`${alt} view ${idx + 1}`}
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
