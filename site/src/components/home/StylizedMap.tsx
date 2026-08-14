import { site } from "@/data/site";

/**
 * A drawn map rather than an iframe.
 *
 * A Google Maps embed would pull in ~700KB of third-party script and set
 * cookies before anyone has clicked anything. This costs a few hundred bytes,
 * matches the brand, and the "Get Directions" button next to it does the
 * actual navigating.
 */
export function StylizedMap({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-sand bg-[#efe7d6] ${className}`}
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        role="img"
        aria-label={`Stylised map showing ${site.name} on Kearny Villa Road in Kearny Mesa, San Diego`}
        preserveAspectRatio="xMidYMid slice"
      >
        {/* blocks */}
        <g fill="#e4d9c2">
          <rect x="0" y="0" width="150" height="105" rx="3" />
          <rect x="176" y="0" width="224" height="105" rx="3" />
          <rect x="0" y="132" width="150" height="168" rx="3" />
          <rect x="176" y="196" width="224" height="104" rx="3" />
        </g>

        {/* freeway hint (I-15 runs alongside Kearny Villa Rd) */}
        <path
          d="M176 0 L176 300"
          stroke="#d8c9ab"
          strokeWidth="26"
          fill="none"
        />

        {/* the roads */}
        <path d="M163 0 L163 300" stroke="#f7f2e7" strokeWidth="17" fill="none" />
        <path d="M0 118 L400 118" stroke="#f7f2e7" strokeWidth="13" fill="none" />
        <path
          d="M0 118 L400 118"
          stroke="#e0d4bd"
          strokeWidth="1"
          strokeDasharray="7 7"
          fill="none"
        />

        {/* road labels */}
        <text
          x="152"
          y="250"
          fill="#8d8175"
          fontSize="10"
          fontFamily="var(--font-dm-sans), sans-serif"
          letterSpacing="1.6"
          transform="rotate(-90 152 250)"
        >
          KEARNY VILLA RD
        </text>
        <text
          x="238"
          y="112"
          fill="#8d8175"
          fontSize="9.5"
          fontFamily="var(--font-dm-sans), sans-serif"
          letterSpacing="1.6"
        >
          CLAIREMONT MESA BLVD
        </text>

        {/* us */}
        <g>
          <circle cx="163" cy="171" r="21" fill="#6f8442" opacity="0.16">
            <animate
              attributeName="r"
              values="17;25;17"
              dur="3.4s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.22;0.04;0.22"
              dur="3.4s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="163" cy="171" r="8" fill="#2e2620" />
          <circle cx="163" cy="171" r="3" fill="#f7f2e7" />
        </g>

        <text
          x="182"
          y="168"
          fill="#2e2620"
          fontSize="15"
          fontFamily="var(--font-fraunces), Georgia, serif"
        >
          Easy Does It
        </text>
        <text
          x="182"
          y="184"
          fill="#8d8175"
          fontSize="9.5"
          fontFamily="var(--font-dm-sans), sans-serif"
        >
          5375 Kearny Villa Rd #112
        </text>

      </svg>
    </div>
  );
}
