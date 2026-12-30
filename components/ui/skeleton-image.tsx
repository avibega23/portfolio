"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

// Shows a skeleton behind a `fill` image until it loads. The parent must be
// positioned. The image itself is never hidden, so it can paint before hydration.
export function SkeletonImage({ onLoad, onError, alt, ...props }: ImageProps) {
  const [settled, setSettled] = useState(false);

  return (
    <>
      {settled ? null : (
        <span aria-hidden="true" className="skeleton absolute inset-0" />
      )}
      <Image
        {...props}
        alt={alt}
        onLoad={(event) => {
          setSettled(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          setSettled(true);
          onError?.(event);
        }}
      />
    </>
  );
}
