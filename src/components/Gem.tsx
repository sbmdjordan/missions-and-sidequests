interface GemProps {
  color?: string;
  size?: number;
}

// A faceted diamond gem — the XP currency motif.
export function Gem({ color = '#21b8a6', size = 22 }: GemProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <polygon points="16,2 28,12 16,30 4,12" fill={color} stroke="#1a1230" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="16,2 28,12 16,12" fill="#ffffff" opacity="0.45" />
      <polygon points="16,2 4,12 16,12" fill="#ffffff" opacity="0.2" />
      <polygon points="4,12 16,12 16,30" fill="#000000" opacity="0.12" />
    </svg>
  );
}
