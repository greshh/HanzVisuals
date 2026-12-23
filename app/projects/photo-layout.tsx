"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const PHOTO_GAP_REM = 1;
const PHOTO_FRAME_HEIGHT_FALLBACK = "clamp(12rem, 30vw, 24rem)";

interface ImageDimensions {
  width: number;
  height: number;
}

export interface PhotoImage {
  src: string;
  alt: string;
  widthPercent?: number;
  priority?: boolean;
}

interface PhotoLayoutProps {
  images: readonly PhotoImage[];
}

function getWidthShares(images: readonly PhotoImage[]) {
  if (images.length < 1 || images.length > 3) {
    throw new RangeError("Photo layouts must contain between one and three images.");
  }

  let specifiedWidthTotal = 0;
  let unspecifiedWidthCount = 0;

  for (const image of images) {
    if (image.widthPercent === undefined) {
      unspecifiedWidthCount += 1;
      continue;
    }

    if (
      !Number.isFinite(image.widthPercent) ||
      image.widthPercent <= 0 ||
      image.widthPercent > 100
    ) {
      throw new RangeError("Specified photo widths must be greater than 0 and no more than 100.");
    }

    specifiedWidthTotal += image.widthPercent;
  }

  if (
    specifiedWidthTotal > 100 ||
    (unspecifiedWidthCount > 0 && specifiedWidthTotal >= 100)
  ) {
    throw new RangeError("Specified photo widths must leave positive space for unspecified images.");
  }

  const remainingWidth = 100 - specifiedWidthTotal;

  return images.map((image) =>
    image.widthPercent ?? remainingWidth / unspecifiedWidthCount,
  );
}

export default function PhotoLayout({ images }: PhotoLayoutProps) {
  const widthShares = getWidthShares(images);
  const gapCount = images.length - 1;
  const frameRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [frameWidths, setFrameWidths] = useState<number[]>([]);
  const [imageDimensions, setImageDimensions] = useState<
    Array<ImageDimensions | undefined>
  >([]);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      setFrameWidths((currentWidths) => {
        const nextWidths = [...currentWidths];
        let changed = false;

        for (const entry of entries) {
          const index = frameRefs.current.indexOf(entry.target as HTMLDivElement);
          if (index >= 0 && nextWidths[index] !== entry.contentRect.width) {
            nextWidths[index] = entry.contentRect.width;
            changed = true;
          }
        }

        return changed ? nextWidths : currentWidths;
      });
    });

    frameRefs.current.slice(0, images.length).forEach((frame) => {
      if (frame) observer.observe(frame);
    });

    return () => observer.disconnect();
  }, [images.length]);

  const renderedImageHeights = images.map((_, index) => {
    const dimensions = imageDimensions[index];
    const frameWidth = frameWidths[index];

    return dimensions && frameWidth > 0
      ? (frameWidth * dimensions.height) / dimensions.width
      : undefined;
  });
  const photoFrameHeight = renderedImageHeights.every(
    (height): height is number => height !== undefined,
  )
    ? `${Math.min(...renderedImageHeights)}px`
    : PHOTO_FRAME_HEIGHT_FALLBACK;

  return (
    <div
      className="flex w-full flex-col md:flex-row"
      style={{ gap: `${PHOTO_GAP_REM}rem` }}
    >
      {images.map((image, index) => {
        const widthShare = widthShares[index];
        const gapAdjustmentRem = (gapCount * PHOTO_GAP_REM * widthShare) / 100;
        const flexBasis = `calc(${widthShare}% - ${gapAdjustmentRem}rem)`;
        const desktopSize = Math.max(1, Math.round(widthShare * 0.85));
        const frameStyle: CSSProperties & { "--photo-flex-basis": string } = {
          "--photo-flex-basis": flexBasis,
          height: photoFrameHeight,
        };

        return (
          <div
            key={`${image.src}-${index}`}
            ref={(frame) => {
              frameRefs.current[index] = frame;
            }}
            className="relative w-full shrink-0 overflow-hidden md:min-w-0 md:basis-[var(--photo-flex-basis)]"
            style={frameStyle}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={image.priority}
              sizes={`(max-width: 767px) 100vw, ${desktopSize}vw`}
              className="object-cover"
              onLoad={(event) => {
                const { naturalWidth, naturalHeight } = event.currentTarget;
                setImageDimensions((currentDimensions) => {
                  const nextDimensions = [...currentDimensions];
                  nextDimensions[index] = {
                    width: naturalWidth,
                    height: naturalHeight,
                  };
                  return nextDimensions;
                });
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
