/** One shoe print: sole and heel. */
const step = 'M-7.5 5C-9.5-3-9-17 0-17S9.5-3 7.5 5zM-7 9H7v3.5a7 7 0 0 1-14 0z';

/**
 * Site logo: two steps ("doi pași") between code brackets ("IT").
 * app/icon.png, app/apple-icon.png and app/favicon.ico are exports of it.
 */
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false" className="shrink-0">
      <rect width="64" height="64" rx="14" fill="#23421A" />
      <path
        d="M15.5 21 6 32l9.5 11M48.5 21 58 32l-9.5 11"
        fill="none"
        stroke="#A8D08D"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d={step} transform="translate(25.5 38) scale(.68)" fill="#F7941D" />
      <path d={step} transform="translate(38 28.5) scale(.68)" fill="#fff" />
    </svg>
  );
}
