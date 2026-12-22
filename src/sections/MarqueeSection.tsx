import { useEffect, useRef, useState, type ReactElement } from 'react';
import { MARQUEE_IMAGES } from '../data/content';

const ROW_ONE = MARQUEE_IMAGES.slice(0, 11);
const ROW_TWO = MARQUEE_IMAGES.slice(11);

const TRIPLED_ROW_ONE = [...ROW_ONE, ...ROW_ONE, ...ROW_ONE];
const TRIPLED_ROW_TWO = [...ROW_TWO, ...ROW_TWO, ...ROW_TWO];

const SCROLL_FACTOR = 0.3;
const BASE_OFFSET = 200;

const buildTiles = (images: string[]): ReactElement[] =>
  images.map((src, index) => (
    <img
      key={`${src}-${index}`}
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover"
    />
  ));

// Static tile elements keep their identity across scroll updates,
// so React only patches the row transform while scrolling.
const ROW_ONE_TILES = buildTiles(TRIPLED_ROW_ONE);
const ROW_TWO_TILES = buildTiles(TRIPLED_ROW_TWO);

function MarqueeRow({
  tiles,
  offset,
  direction,
}: {
  tiles: ReactElement[];
  offset: number;
  direction: 'right' | 'left';
}) {
  const shift = offset - BASE_OFFSET;
  const transform = direction === 'right' ? `translateX(${shift}px)` : `translateX(${-shift}px)`;

  return (
    <div className="flex gap-3" style={{ transform, willChange: 'transform' }}>
      {tiles}
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const updateOffset = () => {
      const node = sectionRef.current;
      if (!node) return;
      const sectionTop = node.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * SCROLL_FACTOR);
    };

    updateOffset();
    window.addEventListener('scroll', updateOffset, { passive: true });
    window.addEventListener('resize', updateOffset, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateOffset);
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Selected 3D work"
      className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <MarqueeRow tiles={ROW_ONE_TILES} offset={offset} direction="right" />
        <MarqueeRow tiles={ROW_TWO_TILES} offset={offset} direction="left" />
      </div>
    </section>
  );
}
