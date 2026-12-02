// The brand mark: a white "A" on a dark tile, with the red dot where the crossbar would be.
// The same drawing is the favicon (src/app/icon.svg) and public/logo.svg.
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#121212" />
      <path d="M10 52 26 12h12l16 40H44L32 22 20 52z" fill="#fff" />
      <circle cx="32" cy="42" r="4.5" fill="#d61f43" />
    </svg>
  );
}
