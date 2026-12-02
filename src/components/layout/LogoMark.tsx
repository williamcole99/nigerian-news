// The brand mark: a white "N" on a dark tile, with the red dot of a news masthead.
// The same drawing is the favicon (src/app/icon.svg) and public/logo.svg.
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#121212" />
      <path d="M18 46V18h6l16 22V18h6v28h-6L24 24v22z" fill="#fff" />
      <circle cx="48" cy="48" r="3.6" fill="#d61f43" />
    </svg>
  );
}
