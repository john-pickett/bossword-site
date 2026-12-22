// The battle scene from the game's MarshScene, split so the hills can stretch across a wide page.
export function MarshHills({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M0 90q180-70 360-14t360-4 360 0 360-10v238H0z" fill="#2f8c86" />
      <path d="M0 160q260-50 520-16t480-10 440 6v160H0z" fill="#1d6d70" />
      <path d="M0 240h1440v60H0z" fill="#0f3f45" />
    </svg>
  );
}

export function MarshTree({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 70 86 212" className={className} aria-hidden>
      <path d="M18 280q-4-90 12-160L4 88l32 18 12-42 4 46 30-20-24 32q-8 70 6 158z" fill="#12474c" />
    </svg>
  );
}

export function Moon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 252 252" className={className} aria-hidden>
      <circle cx={126} cy={126} r={126} fill="#f7dc8b" />
      <circle cx={52} cy={60} r={14} fill="#ebca70" />
      <circle cx={214} cy={104} r={12} fill="#ebca70" />
      <circle cx={34} cy={150} r={9} fill="#ebca70" />
    </svg>
  );
}
