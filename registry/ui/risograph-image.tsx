"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface RisographImageProps {
  /** Image to print. Other sites must allow it to be read (CORS). */
  src: string;
  alt: string;
  /** One to four ink colours, printed in order. Any CSS colour except `var()`. */
  inks?: string[];
  /** Colour of the paper. Default `"#F6F1E4"`. */
  paper?: string;
  /** How far the layers sit out of line, in pixels. Default `3`. */
  misregister?: number;
  /** Speckle in the ink, from `0` (smooth) to `1` (coarse). Default `0.6`. */
  grain?: number;
  /** Let the pointer push the layers around. Default `true`. */
  interactive?: boolean;
  className?: string;
}

const DEFAULT_INKS = ["#FFD400", "#FF4C8B", "#0067B1"];
/** Wide enough to look crisp, small enough to separate without a pause. */
const PRINT_WIDTH = 900;
/** Direction each layer slips in. */
const SLIP = [
  [-0.7, 0.5],
  [0.9, -0.3],
  [-0.2, -0.9],
  [0.5, 0.8],
] as const;

type Rgb = [number, number, number];

function parseColor(color: string): Rgb {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return [0, 0, 0];
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
}

/** How strongly a channel is absorbed. Inks on top of each other add up. */
const absorb = (channel: number): number =>
  -Math.log(Math.max(channel, 8) / 255);

/**
 * Works out how much of each ink every pixel needs so the overprinted layers
 * come as close to the photo as those inks allow, then speckles each layer.
 */
function separate(image: ImageData, inks: Rgb[], grain: number): ImageData[] {
  const { data, width, height } = image;
  const plates = inks.map(() => new ImageData(width, height));
  const vectors = inks.map((ink) => ink.map(absorb));
  const lengths = vectors.map(
    ([r, g, b]) => r * r + g * g + b * b || Number.EPSILON,
  );
  const amount = new Float32Array(inks.length);

  for (let i = 0; i < data.length; i += 4) {
    let r = absorb(data[i]);
    let g = absorb(data[i + 1]);
    let b = absorb(data[i + 2]);
    amount.fill(0);
    // Coordinate descent: fit one ink at a time to what is still missing.
    for (let pass = 0; pass < 6; pass++) {
      for (let k = 0; k < inks.length; k++) {
        const v = vectors[k];
        const want = amount[k] + (r * v[0] + g * v[1] + b * v[2]) / lengths[k];
        const next = Math.min(1, Math.max(0, want));
        const change = next - amount[k];
        amount[k] = next;
        r -= change * v[0];
        g -= change * v[1];
        b -= change * v[2];
      }
    }
    for (let k = 0; k < inks.length; k++) {
      const plate = plates[k].data;
      const speck = Math.random() < amount[k] ? 1 : 0;
      plate[i] = inks[k][0];
      plate[i + 1] = inks[k][1];
      plate[i + 2] = inks[k][2];
      plate[i + 3] =
        (amount[k] * (1 - grain) + speck * grain) * (data[i + 3] / 255) * 255;
    }
  }
  return plates;
}

function Plate({
  image,
  index,
  slip,
  pointerX,
  pointerY,
}: {
  image: ImageData;
  index: number;
  slip: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [dx, dy] = SLIP[index % SLIP.length];
  // Each plate answers the pointer in its own direction, so they part.
  const x = useTransform(pointerX, (v) => slip * (dx + v * dx * 4));
  const y = useTransform(pointerY, (v) => slip * (dy + v * dy * 4));

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    canvas.width = image.width;
    canvas.height = image.height;
    canvas.getContext("2d")?.putImageData(image, 0, 0);
  }, [image]);

  return (
    <motion.canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 size-full object-cover mix-blend-multiply"
      style={{ x, y }}
    />
  );
}

/**
 * Reprints a photo as a risograph: a few spot-colour inks, laid over each
 * other a little out of line. Move across it to push the layers apart.
 */
export function RisographImage({
  src,
  alt,
  inks = DEFAULT_INKS,
  paper = "#F6F1E4",
  misregister = 3,
  grain = 0.6,
  interactive = true,
  className,
}: RisographImageProps): React.JSX.Element {
  const [plates, setPlates] = useState<ImageData[] | null>(null);
  const [failed, setFailed] = useState(false);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 160, damping: 14 });
  const y = useSpring(pointerY, { stiffness: 160, damping: 14 });
  // Inks are usually written inline; compare them by content instead.
  const inksKey = JSON.stringify(inks.slice(0, 4));

  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      if (cancelled) return;
      try {
        const scale = Math.min(1, PRINT_WIDTH / image.naturalWidth);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) throw new Error("No 2D canvas");
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        setPlates(
          separate(
            ctx.getImageData(0, 0, canvas.width, canvas.height),
            (JSON.parse(inksKey) as string[]).map(parseColor),
            Math.min(1, Math.max(0, grain)),
          ),
        );
        setFailed(false);
      } catch {
        // The site hosting the image doesn't let scripts read it.
        setFailed(true);
      }
    };
    image.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    image.src = src;
    return () => {
      cancelled = true;
    };
  }, [grain, inksKey, src]);

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ): void => {
    if (!interactive || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = (): void => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      role="img"
      aria-label={alt}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className={cn(
        "relative isolate aspect-[4/5] w-80 max-w-full overflow-hidden",
        className,
      )}
      style={{ backgroundColor: paper }}
    >
      {failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <motion.div
          className="absolute inset-3"
          initial={false}
          animate={{ opacity: plates ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4 }}
        >
          {plates?.map((plate, index) => (
            <Plate
              key={index}
              image={plate}
              index={index}
              slip={misregister}
              pointerX={x}
              pointerY={y}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}

export default RisographImage;
