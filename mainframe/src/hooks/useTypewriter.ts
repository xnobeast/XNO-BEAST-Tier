import { useEffect, useState } from 'react';

export function useTypewriter(
  text: string,
  speed = 38,
  startDelay = 600,
  enabled = true
) {
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (!enabled) {
      setCharCount(0);
      return;
    }

    setCharCount(0);

    let intervalId: ReturnType<typeof setInterval> | undefined;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setCharCount((prev) => {
          if (prev >= text.length) {
            if (intervalId) {
              clearInterval(intervalId);
            }
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [text, speed, startDelay, enabled]);

  return {
    displayed: text.slice(0, charCount),
    done: enabled && charCount >= text.length,
  };
}
