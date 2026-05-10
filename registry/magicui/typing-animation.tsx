"use client";

import { useEffect, useMemo, useState } from "react";

type TypingAnimationProps = {
  words: string[];
  blinkCursor?: boolean;
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseDelay?: number;
  loop?: boolean;
  className?: string;
  typedClassName?: string;
  untypedClassName?: string;
  cursorClassName?: string;
};

export function TypingAnimation({
  words,
  blinkCursor = true,
  typeSpeed = 100,
  deleteSpeed = 100,
  pauseDelay = 2000,
  loop = false,
  className,
  typedClassName,
  untypedClassName,
  cursorClassName,
}: TypingAnimationProps) {
  const safeWords = useMemo(() => words.filter(Boolean), [words]);
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (safeWords.length === 0) {
      setText("");
      return;
    }

    const currentWord = safeWords[wordIndex];
    const reachedEnd = text === currentWord;
    const reachedStart = text.length === 0;
    const finishedAllWords = wordIndex === safeWords.length - 1;

    let timeout = typeSpeed;

    if (isDeleting) {
      if (reachedStart) {
        if (!loop && finishedAllWords) {
          return;
        }

        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % safeWords.length);
        timeout = typeSpeed;
      } else {
        timeout = deleteSpeed;
      }
    } else if (reachedEnd) {
      if (!loop && finishedAllWords) {
        return;
      }

      timeout = pauseDelay;
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), timeout);
      return () => window.clearTimeout(pauseTimer);
    }

    const timer = window.setTimeout(() => {
      if (isDeleting) {
        setText(currentWord.slice(0, Math.max(0, text.length - 1)));
      } else {
        setText(currentWord.slice(0, Math.min(currentWord.length, text.length + 1)));
      }
    }, timeout);

    return () => window.clearTimeout(timer);
  }, [deleteSpeed, isDeleting, loop, pauseDelay, safeWords, text, typeSpeed, wordIndex]);

  const containerClass = className ?? "";
  const activeWord = safeWords[wordIndex] ?? "";
  const typedText = activeWord.slice(0, text.length);
  const untypedText = activeWord.slice(text.length);
  const typedColorClass = typedClassName ?? "text-zinc-900";
  const untypedColorClass = untypedClassName ?? "text-zinc-400";
  const cursorColorClass = cursorClassName ?? "text-red-500";

  return (
    <span className={containerClass} aria-live="polite">
      <span className={typedColorClass}>{typedText}</span>
      {blinkCursor ? (
        <span
          className={`inline-block w-[1px] animate-pulse align-middle ${cursorColorClass}`}
          aria-hidden="true"
        >
          |
        </span>
      ) : null}
      <span className={untypedColorClass}>{untypedText}</span>
    </span>
  );
}