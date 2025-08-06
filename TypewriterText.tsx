import React, { useState, useEffect } from 'react';
import { ThemedText } from './ThemedText';
import { TextStyle } from 'react-native';

interface TypewriterTextProps {
  text: string;
  speed?: number; // milliseconds per character
  delay?: number; // delay before starting
  style?: TextStyle;
  onComplete?: () => void;
  startAnimation?: boolean;
}

export function TypewriterText({ 
  text, 
  speed = 50, 
  delay = 0, 
  style, 
  onComplete,
  startAnimation = true 
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  useEffect(() => {
    if (!startAnimation || !text) {
      setDisplayedText(text);
      return;
    }

    setDisplayedText('');
    setIsAnimating(true);

    const startTimer = setTimeout(() => {
      let index = 0;
      const timer = setInterval(() => {
        if (index <= text.length) {
          setDisplayedText(text.slice(0, index));
          index++;
        } else {
          clearInterval(timer);
          setIsAnimating(false);
          onComplete?.();
        }
      }, speed);

      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(startTimer);
  }, [text, speed, delay, startAnimation, onComplete]);

  return (
    <ThemedText style={style}>
      {displayedText}
      {isAnimating && (
        <ThemedText style={[style, { opacity: 0.7 }]}>|</ThemedText>
      )}
    </ThemedText>
  );
}

export default TypewriterText;