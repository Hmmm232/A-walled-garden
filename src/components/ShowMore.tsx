'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './ShowMore.module.css';

interface Props {
  text: string;
  maxLines?: number;
}

export default function ShowMore({ text, maxLines = 4 }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [needsClamp, setNeedsClamp] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    // Check if the text actually overflows
    setNeedsClamp(el.scrollHeight > el.clientHeight + 2);
  }, [text, maxLines]);

  return (
    <div className={styles.wrapper}>
      <div
        ref={textRef}
        className={styles.text}
        style={
          !expanded
            ? {
                display: '-webkit-box',
                WebkitLineClamp: maxLines,
                WebkitBoxOrient: 'vertical' as const,
                overflow: 'hidden',
              }
            : undefined
        }
      >
        {text.split('\n').map((line, i) => (
          <span key={i}>
            {line}
            {i < text.split('\n').length - 1 && <br />}
          </span>
        ))}
      </div>
      {needsClamp && (
        <button
          className={styles.toggle}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  );
}
