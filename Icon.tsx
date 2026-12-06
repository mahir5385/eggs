const paths: Record<string, React.ReactNode> = {
  egg: <path d="M12 3c-3.6 0-6.5 5-6.5 9.2A6.5 6.5 0 0 0 12 19a6.5 6.5 0 0 0 6.5-6.8C18.5 8 15.6 3 12 3z" />,
  truck: (
    <>
      <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" />
      <path d="M5 19c2-4 5-7 9-9" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  cart: (
    <>
      <path d="M3 4h2.5l2 11h10.5l2-8H7" />
      <circle cx="9.5" cy="19" r="1.5" />
      <circle cx="17" cy="19" r="1.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  cash: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

/** Placeholder shown when a product has no photo yet. */
export function EggPlaceholder() {
  return (
    <div className="egg-placeholder" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <ellipse cx="100" cy="176" rx="64" ry="8" fill="#E4D9BC" />
        <path d="M100 22c-30 0-54 42-54 78a54 54 0 0 0 108 0c0-36-24-78-54-78z" fill="#FFFFFF" stroke="#2F5D3A" strokeWidth="4" />
        <path d="M64 112c10 14 26 22 36 22" fill="none" stroke="#F2B632" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}
