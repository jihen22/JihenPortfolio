import clsx from 'clsx'

export type MascotMood = 'idle' | 'happy' | 'wow' | 'sad'

/**
 * Jiji, a tiny robot drawn in SVG. Eyes blink on their own; the mood changes the face.
 * Pure SVG + CSS animations (see .jiji-* in tailwind.css), so it stays crisp at any size.
 */
export function Mascot({ mood = 'idle', className }: { mood?: MascotMood; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={clsx('overflow-visible', className)} aria-hidden>
      <defs>
        <linearGradient id="jiji-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--accent-2))" />
        </linearGradient>
      </defs>

      {/* antenna with a beating heart */}
      <line x1="32" y1="13" x2="32" y2="6" stroke="url(#jiji-body)" strokeWidth="2.5" strokeLinecap="round" />
      <path
        className="jiji-heart"
        d="M32 6.5c-1-1.8-4-1.6-4 .8 0 1.7 2.2 3 4 4.4 1.8-1.4 4-2.7 4-4.4 0-2.4-3-2.6-4-.8z"
        fill="#fb7185"
      />

      {/* ears */}
      <rect x="5" y="25" width="6" height="12" rx="3" fill="url(#jiji-body)" />
      <rect x="53" y="25" width="6" height="12" rx="3" fill="url(#jiji-body)" />

      {/* head */}
      <rect x="9" y="13" width="46" height="38" rx="17" fill="url(#jiji-body)" />
      {/* face screen */}
      <rect x="15" y="20" width="34" height="24" rx="11" fill="#0b1020" />

      {/* eyes */}
      {mood === 'happy' ? (
        <g stroke="#7cf5e3" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M21.5 32 q3.5 -4.5 7 0" />
          <path d="M35.5 32 q3.5 -4.5 7 0" />
        </g>
      ) : mood === 'wow' ? (
        <g fill="#7cf5e3">
          <circle cx="25" cy="30" r="4" />
          <circle cx="39" cy="30" r="4" />
          <circle cx="26.3" cy="28.6" r="1.3" fill="#fff" />
          <circle cx="40.3" cy="28.6" r="1.3" fill="#fff" />
        </g>
      ) : (
        <g className="jiji-eyes" fill="#7cf5e3">
          <ellipse cx="25" cy="30" rx="3" ry={mood === 'sad' ? 2.4 : 3.8} />
          <ellipse cx="39" cy="30" rx="3" ry={mood === 'sad' ? 2.4 : 3.8} />
        </g>
      )}

      {/* blush */}
      <ellipse cx="19.5" cy="37.5" rx="2.6" ry="1.6" fill="#fb7185" opacity="0.75" />
      <ellipse cx="44.5" cy="37.5" rx="2.6" ry="1.6" fill="#fb7185" opacity="0.75" />

      {/* mouth */}
      {mood === 'wow' ? (
        <ellipse cx="32" cy="38.5" rx="2.2" ry="2.6" fill="#7cf5e3" />
      ) : mood === 'sad' ? (
        <path d="M28.5 40 q3.5 -3 7 0" stroke="#7cf5e3" strokeWidth="2" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M28 37 q4 4 8 0" stroke="#7cf5e3" strokeWidth="2" strokeLinecap="round" fill="none" />
      )}

      {/* little body + waving arm */}
      <rect x="22" y="50" width="20" height="10" rx="5" fill="url(#jiji-body)" />
      <rect className="jiji-arm" x="42" y="50" width="9" height="4" rx="2" fill="url(#jiji-body)" />
    </svg>
  )
}
