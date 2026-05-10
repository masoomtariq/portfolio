"use client";

import { useState, useEffect } from 'react';
import { cn } from './utils';

interface TypingAnimationProps {
  words: string;
  className?: string;
  untypedClassName?: string;
  blinkCursor?: boolean;
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseDelay?: number;
  loop?: boolean;
  onComplete?: () => void;
}

export function TypingAnimation({
  words,
  className,
  untypedClassName = 'text-gray-700',
  blinkCursor = true,
  typeSpeed = 100,
  deleteSpeed = 50,
  pauseDelay = 2000,
  loop = false,
  onComplete,
}: TypingAnimationProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      const pauseTimeout = setTimeout(() => {
        setIsPaused(false);
        if (loop) {
          setIsDeleting(true);
        } else if (onComplete) {
          onComplete();
        }
      }, pauseDelay);
      return () => clearTimeout(pauseTimeout);
    }

    if (isDeleting) {
      if (currentIndex > 0) {
        const timeout = setTimeout(() => {
          setCurrentIndex(currentIndex - 1);
        }, deleteSpeed);
        return () => clearTimeout(timeout);
      } else {
        setIsDeleting(false);
      }
    } else {
      if (currentIndex < words.length) {
        const timeout = setTimeout(() => {
          setCurrentIndex(currentIndex + 1);
        }, typeSpeed);
        return () => clearTimeout(timeout);
      } else if (loop || onComplete) {
        setIsPaused(true);
      }
    }
  }, [currentIndex, isDeleting, isPaused, words, typeSpeed, deleteSpeed, pauseDelay, loop, onComplete]);

  const typedText = words.substring(0, currentIndex);
  const untypedText = words.substring(currentIndex);

  return (
    <span className="inline-block whitespace-pre-wrap">
      <span className={cn(className)}>{typedText}</span>
      {blinkCursor && (
        <span className="inline-block w-[2px] h-[1em] bg-blue-400 animate-pulse" />
      )}
      <span className={cn(untypedClassName)}>{untypedText}</span>
    </span>
  );
}
