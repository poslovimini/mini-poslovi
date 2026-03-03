import { useEffect, useState } from "react";

const useMinDelay = (delayMs: number) => {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), delayMs);
    return () => clearTimeout(timer);
  }, [delayMs]);

  return done;
};

export { useMinDelay };
