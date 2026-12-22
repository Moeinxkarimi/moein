import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Fragment, useRef, type CSSProperties } from 'react';

export interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}

function AnimatedChar({ char, progress, start, end }: AnimatedCharProps) {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible">{char}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const total = text.length;
  let cursor = 0;

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wordIndex) => {
        const wordStart = cursor;
        cursor += word.length;
        const isLast = wordIndex === words.length - 1;
        if (!isLast) cursor += 1; // account for the space between words

        return (
          <Fragment key={`${word}-${wordIndex}`}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, charIndex) => {
                const index = wordStart + charIndex;
                return (
                  <AnimatedChar
                    key={charIndex}
                    char={char}
                    progress={scrollYProgress}
                    start={index / total}
                    end={(index + 1) / total}
                  />
                );
              })}
            </span>
            {!isLast ? ' ' : null}
          </Fragment>
        );
      })}
    </p>
  );
}
