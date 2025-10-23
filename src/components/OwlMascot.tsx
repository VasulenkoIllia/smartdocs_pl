import { memo } from "react"
import { cn } from "@/lib/utils"
import "@/styles/owlMascot.css"

type OwlSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl"

interface OwlMascotProps {
  size?: OwlSize
  animated?: boolean
  showDocuments?: boolean
  className?: string
}

const sizeClasses: Record<OwlSize, string> = {
  xs: "w-10",
  sm: "w-16",
  md: "w-24",
  lg: "w-32",
  xl: "w-40",
  "2xl": "w-60"
}

const OwlMascot = memo(function OwlMascot({
  size = "md",
  animated = true,
  showDocuments = false,
  className
}: OwlMascotProps) {
  return (
    <div
      className={cn(
        "smart-owl",
        sizeClasses[size],
        !animated && "smart-owl--static",
        !showDocuments && "smart-owl--no-docs",
        className
      )}
    >
      <svg
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        role="img"
        aria-label="Анімована корпоративна сова SmartDocs"
      >
        <defs>
          <linearGradient id="docGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8faff" />
            <stop offset="100%" stopColor="#d3deff" />
          </linearGradient>
          <linearGradient id="docFold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d8e2ff" />
            <stop offset="100%" stopColor="#b7c5ef" />
          </linearGradient>
          <radialGradient id="docGlowGradientBlue" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#609bff" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#79b1ff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#a3c1ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="docGlowGradientPink" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#ff5f9a" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#ff7fb0" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffb1cf" stopOpacity="0" />
          </radialGradient>
          <filter id="docGlowBlur" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="6.8" />
          </filter>
        </defs>

        <g className="owl-figure">
          <ellipse className="shadow" cx="100" cy="155" rx="40" ry="6" fill="hsl(215, 25%, 27%)" opacity="0.15" />

          <g className="body">
            <ellipse
              cx="100"
              cy="120"
              rx="45"
              ry="55"
              fill="hsl(215, 75%, 70%)"
              stroke="hsl(215, 75%, 55%)"
              strokeWidth="2"
            />
            <ellipse cx="100" cy="130" rx="28" ry="35" fill="hsl(215, 75%, 85%)" />
          </g>

          <g className="wing wing-left">
            <ellipse
              className="wing-shape"
              cx="70"
              cy="110"
              rx="15"
              ry="25"
              fill="hsl(215, 75%, 60%)"
              stroke="hsl(215, 75%, 45%)"
              strokeWidth="1.5"
            />
          </g>
          <g className="wing wing-right">
            <ellipse
              className="wing-shape wave"
              cx="130"
              cy="110"
              rx="15"
              ry="25"
              fill="hsl(215, 75%, 60%)"
              stroke="hsl(215, 75%, 45%)"
              strokeWidth="1.5"
            />
          </g>

          <g className="head">
            <circle cx="100" cy="85" r="35" fill="hsl(215, 75%, 70%)" stroke="hsl(215, 75%, 55%)" strokeWidth="2" />
          </g>

          <ellipse className="ear-left" cx="85" cy="55" rx="8" ry="15" fill="hsl(215, 75%, 55%)" />
          <ellipse className="ear-right" cx="115" cy="55" rx="8" ry="15" fill="hsl(215, 75%, 55%)" />

          <g className="eye eye-left">
            <circle cx="88" cy="78" r="12" fill="#ffffff" stroke="hsl(215, 25%, 40%)" strokeWidth="1" />
            <circle cx="88" cy="78" r="7" fill="hsl(215, 100%, 25%)" />
            <circle cx="90" cy="75" r="2" fill="#ffffff" opacity="0.9" />
          </g>

          <g className="eye eye-right">
            <circle cx="112" cy="78" r="12" fill="#ffffff" stroke="hsl(215, 25%, 40%)" strokeWidth="1" />
            <circle cx="112" cy="78" r="7" fill="hsl(215, 100%, 25%)" />
            <circle cx="114" cy="75" r="2" fill="#ffffff" opacity="0.9" />
          </g>

          <path className="beak" d="M100 90 L95 100 L105 100 Z" fill="hsl(35, 75%, 60%)" stroke="hsl(35, 75%, 45%)" strokeWidth="1" />

          <g fill="hsl(35, 75%, 60%)" stroke="hsl(35, 75%, 45%)" strokeWidth="1">
            <ellipse cx="85" cy="170" rx="8" ry="5" />
            <ellipse cx="115" cy="170" rx="8" ry="5" />
            <line x1="78" y1="172" x2="76" y2="175" strokeWidth="1.5" />
            <line x1="82" y1="173" x2="80" y2="176" strokeWidth="1.5" />
            <line x1="88" y1="173" x2="86" y2="176" strokeWidth="1.5" />
            <line x1="108" y1="172" x2="106" y2="175" strokeWidth="1.5" />
            <line x1="115" y1="173" x2="113" y2="176" strokeWidth="1.5" />
            <line x1="122" y1="172" x2="124" y2="175" strokeWidth="1.5" />
          </g>

          {showDocuments && (
            <g className="documents" transform="translate(110 90)">
              <g className="doc doc-1" transform="translate(58 -64) rotate(6)">
                <circle className="doc-glow doc-glow-blue doc-glow-1" cx="0" cy="0" r="22" fill="url(#docGlowGradientBlue)" filter="url(#docGlowBlur)" />
                <circle className="doc-glow doc-glow-pink doc-glow-1" cx="0" cy="0" r="24" fill="url(#docGlowGradientPink)" filter="url(#docGlowBlur)" />
                <path
                  d="M-10 -12h18a4 4 0 0 1 4 4v18l-7 7h-15a4 4 0 0 1 -4 -4v-21a4 4 0 0 1 4 -4z"
                  fill="url(#docGradient)"
                  stroke="rgba(52, 82, 155, 0.35)"
                  strokeWidth="1.2"
                />
                <path d="M7 -12h4a4 4 0 0 1 4 4v6l-6 -0.2z" fill="url(#docFold)" />
                <line x1="-7" y1="-2" x2="4" y2="-2" stroke="rgba(48,76,138,0.35)" strokeWidth="1" strokeLinecap="round" />
                <line x1="-7" y1="3" x2="1" y2="3" stroke="rgba(48,76,138,0.25)" strokeWidth="1" strokeLinecap="round" />
                <rect x="-6" y="-8" width="7" height="3.4" rx="1" fill="#a8c6ff" opacity="0.6" />
                <rect x="-6" y="-3" width="9" height="2.6" rx="1.3" fill="rgba(71,102,170,0.28)" />
                <rect x="-6" y="1" width="8" height="2.4" rx="1.2" fill="rgba(71,102,170,0.2)" />
                <g transform="translate(-18 -16)">
                  <g className="spark">
                    <path d="M0 -2 L1.5 -0.7 L2.4 0 L1.5 0.7 L0 2 L-1.5 0.7 L-2.4 0 L-1.5 -0.7 Z" fill="#dce7ff" opacity="0.85" />
                    <circle cx="0.8" cy="-0.3" r="0.8" fill="#f1f6ff" opacity="0.9" />
                  </g>
                </g>
              </g>

              <g className="doc doc-2" transform="translate(-66 -12) rotate(-8)">
                <circle className="doc-glow doc-glow-blue doc-glow-2" cx="0" cy="0" r="22" fill="url(#docGlowGradientBlue)" filter="url(#docGlowBlur)" />
                <circle className="doc-glow doc-glow-pink doc-glow-2" cx="0" cy="0" r="24" fill="url(#docGlowGradientPink)" filter="url(#docGlowBlur)" />
                <path
                  d="M-12 -16h22a4 4 0 0 1 4 4v20l-9 9h-17a4 4 0 0 1 -4 -4v-25a4 4 0 0 1 4 -4z"
                  fill="url(#docGradient)"
                  stroke="rgba(52, 82, 155, 0.35)"
                  strokeWidth="1.2"
                />
                <path d="M8 -16h4a4 4 0 0 1 4 4v6l-7 -0.2z" fill="url(#docFold)" />
                <line x1="-9" y1="-4" x2="4" y2="-4" stroke="rgba(48,76,138,0.35)" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="-9" y1="2" x2="0" y2="2" stroke="rgba(48,76,138,0.3)" strokeWidth="1" strokeLinecap="round" />
                <rect x="-8" y="-12" width="9" height="4" rx="1" fill="#a8c6ff" opacity="0.6" />
                <rect x="-8" y="-6" width="12" height="2.8" rx="1.4" fill="rgba(71,102,170,0.28)" />
                <rect x="-8" y="-1" width="10" height="2.4" rx="1.2" fill="rgba(71,102,170,0.2)" />
                <g transform="translate(24 -12)">
                  <g className="spark spark-2">
                    <path d="M0 -2 L1.6 -0.6 L2.6 0 L1.6 0.6 L0 2 L-1.6 0.6 L-2.6 0 L-1.6 -0.6 Z" fill="#cddcff" opacity="0.8" />
                    <circle cx="0.6" cy="-0.4" r="0.7" fill="#eef3ff" opacity="0.85" />
                  </g>
                </g>
              </g>

              <g className="doc doc-3" transform="translate(54 40) rotate(12)">
                <circle className="doc-glow doc-glow-blue doc-glow-3" cx="0" cy="0" r="22" fill="url(#docGlowGradientBlue)" filter="url(#docGlowBlur)" />
                <circle className="doc-glow doc-glow-pink doc-glow-3" cx="0" cy="0" r="24" fill="url(#docGlowGradientPink)" filter="url(#docGlowBlur)" />
                <path
                  d="M-11 -15h20a4 4 0 0 1 4 4v18l-8 8h-16a4 4 0 0 1 -4 -4v-23a4 4 0 0 1 4 -4z"
                  fill="url(#docGradient)"
                  stroke="rgba(52, 82, 155, 0.35)"
                  strokeWidth="1.2"
                />
                <path d="M7 -15h4a4 4 0 0 1 4 4v6l-6 -0.2z" fill="url(#docFold)" />
                <line x1="-8" y1="-3" x2="4" y2="-3" stroke="rgba(48,76,138,0.35)" strokeWidth="1" strokeLinecap="round" />
                <line x1="-8" y1="3" x2="2" y2="3" stroke="rgba(48,76,138,0.25)" strokeWidth="1" strokeLinecap="round" />
                <rect x="-7" y="-11" width="8" height="3.4" rx="1" fill="#92bbff" opacity="0.55" />
                <rect x="-7" y="-6" width="10" height="2.4" rx="1.2" fill="rgba(65,96,158,0.26)" />
                <rect x="-7" y="-1" width="9" height="2.2" rx="1.1" fill="rgba(65,96,158,0.2)" />
                <g transform="translate(20 18)">
                  <g className="spark spark-3">
                    <path d="M0 -2.2 L1.3 -0.7 L2.2 0 L1.3 0.7 L0 2.2 L-1.3 0.7 L-2.2 0 L-1.3 -0.7 Z" fill="#d4e1ff" opacity="0.82" />
                    <circle cx="-0.4" cy="0.3" r="0.8" fill="#f4f8ff" opacity="0.8" />
                  </g>
                </g>
              </g>

              <g className="doc doc-4" transform="translate(-40 44) rotate(-10)">
                <circle className="doc-glow doc-glow-blue doc-glow-4" cx="0" cy="0" r="21" fill="url(#docGlowGradientBlue)" filter="url(#docGlowBlur)" />
                <circle className="doc-glow doc-glow-pink doc-glow-4" cx="0" cy="0" r="23" fill="url(#docGlowGradientPink)" filter="url(#docGlowBlur)" />
                <path
                  d="M-10 -13h20a4 4 0 0 1 4 4v16l-7 7h-17a4 4 0 0 1 -4 -4v-19a4 4 0 0 1 4 -4z"
                  fill="url(#docGradient)"
                  stroke="rgba(52, 82, 155, 0.33)"
                  strokeWidth="1.2"
                />
                <path d="M6 -13h4a4 4 0 0 1 4 4v6l-6 -0.2z" fill="url(#docFold)" />
                <line x1="-7" y1="-4" x2="4" y2="-4" stroke="rgba(48,76,138,0.32)" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="-7" y1="1" x2="2" y2="1" stroke="rgba(48,76,138,0.28)" strokeWidth="0.95" strokeLinecap="round" />
                <line x1="-7" y1="6" x2="0" y2="6" stroke="rgba(48,76,138,0.24)" strokeWidth="0.9" strokeLinecap="round" />
                <rect x="-6" y="-9" width="7" height="3.4" rx="1" fill="#9dbdff" opacity="0.6" />
                <rect x="-6" y="-4" width="10" height="2.6" rx="1.3" fill="rgba(71,102,170,0.28)" />
                <rect x="-6" y="0" width="8" height="2.2" rx="1.1" fill="rgba(71,102,170,0.2)" />
                <g transform="translate(-20 14)">
                  <g className="spark spark-3">
                    <path d="M0 -2 L1.2 -0.7 L2 0 L1.2 0.7 L0 2 L-1.2 0.7 L-2 0 L-1.2 -0.7 Z" fill="#dbe6ff" opacity="0.82" />
                    <circle cx="-0.3" cy="0.2" r="0.7" fill="#f4f9ff" opacity="0.82" />
                  </g>
                </g>
              </g>

              <g className="label label-1" transform="translate(66 -70) rotate(6)">
                <text textAnchor="middle" dominantBaseline="middle">
                  INVOICE
                </text>
              </g>
              <g className="label label-2" transform="translate(-72 -12) rotate(-12)">
                <text textAnchor="middle" dominantBaseline="middle">
                  WAYBILL
                </text>
              </g>
              <g className="label label-3" transform="translate(58 46) rotate(12)">
                <text textAnchor="middle" dominantBaseline="middle">
                  REFUND
                </text>
              </g>
              <g className="label label-4" transform="translate(-38 60) rotate(-6)">
                <text textAnchor="middle" dominantBaseline="middle">
                  FACTURA
                </text>
              </g>
            </g>
          )}
        </g>
      </svg>
    </div>
  )
})

export default OwlMascot
