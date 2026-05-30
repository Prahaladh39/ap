'use client';

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
  fade?: boolean;
}

export default function Marquee({
  children,
  speed = 40,
  reverse = false,
  className = '',
  pauseOnHover = false,
  fade = true,
}: MarqueeProps) {
  return (
    <div
      className={`overflow-hidden ${className}`}
      style={fade ? { maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)' } : undefined}
    >
      <div
        className={`flex w-max ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}
        style={{
          animation: `${reverse ? 'marquee-reverse' : 'marquee'} ${speed}s linear infinite`,
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center">{children}</div>
      </div>
    </div>
  );
}
