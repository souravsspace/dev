import { useEffect, useState } from "react";

/**
 * The wall clock in a given IANA zone, as a formatted string.
 *
 * Returns null until the first client tick. The menubar renders a fixed-width
 * placeholder in the meantime so nothing shifts, and so the server and client
 * markup agree.
 */
export function useLocalClock(timeZone: string): string | null {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      hour12: false,
      minute: "2-digit",
      timeZone,
    });

    const tick = () => setTime(format.format(new Date()));
    tick();

    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
}
