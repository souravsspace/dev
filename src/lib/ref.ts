import type { RefObject } from "react";

/**
 * Reads a ref through an explicitly nullable signature.
 *
 * Biome's type inference treats `useRef<T>(null).current` as `null`, so a
 * plain `if (ref.current)` guard is reported as always-falsy even though it
 * is correct at runtime. Going through this accessor restores the
 * `T | null` type the guard is actually testing.
 */
export function readRef<T>(ref: RefObject<T | null>): T | null {
  return ref.current;
}
