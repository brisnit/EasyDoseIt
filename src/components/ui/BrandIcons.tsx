import type { SVGProps } from "react";

/**
 * Brand marks, drawn inline. lucide-react removed third-party brand icons, and
 * inlining two paths is cheaper than pulling in another icon package.
 */

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 2h-3.05v13.4a2.42 2.42 0 1 1-2.42-2.42c.16 0 .32.02.47.05v-3.1a5.6 5.6 0 0 0-.47-.02 5.52 5.52 0 1 0 5.52 5.52V8.9a6.76 6.76 0 0 0 3.95 1.27V7.06a3.8 3.8 0 0 1-2.6-1.03A3.86 3.86 0 0 1 16.6 3.4V2Z" />
    </svg>
  );
}
