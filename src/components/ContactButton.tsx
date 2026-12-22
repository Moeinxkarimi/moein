import type { CSSProperties } from 'react';

export interface ContactButtonProps {
  className?: string;
  label?: string;
}

const BUTTON_STYLE: CSSProperties = {
  background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
  boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
  outline: '2px solid #FFFFFF',
  outlineOffset: '-3px',
};

export default function ContactButton({ className = '', label = 'Contact Me' }: ContactButtonProps) {
  const handleClick = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'end' });
    } else {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      style={BUTTON_STYLE}
      className={`rounded-full whitespace-nowrap px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 ease-out hover:scale-[1.04] active:scale-[0.97] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
    >
      {label}
    </button>
  );
}
