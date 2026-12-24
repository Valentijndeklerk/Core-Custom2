
import React from "react";

interface PrinterPreviewProps {
  color: string;
}

export default function PrinterPreview({ color }: PrinterPreviewProps) {
  return (
    <div className="relative w-full max-w-3xl overflow-hidden">
      <img
        src="/prusa.png"
        alt="Prusa CORE One"
        className="w-full h-auto"
      />

      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1536 1536"
        preserveAspectRatio="none"
      >
        <defs>
          <mask id="led-mask">
            <rect width="1536" height="1536" fill="black" />

            {/* LED-strip */}
            <path
              d="M 420 987
                 Q 550 977 710 988
                 L 710 1001
                 Q 550 991 420 1000 Z"
              fill="white"
            />
          </mask>

          <filter id="led-glow">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>

        {/* LED glow */}
        <rect
          width="1536"
          height="1536"
          fill={color}
          mask="url(#led-mask)"
          filter="url(#led-glow)"
          opacity="0.9"
        />

        {/* LED zelf */}
        <rect
          width="1536"
          height="1536"
          fill={color}
          mask="url(#led-mask)"
          style={{ mixBlendMode: "screen" }}
        />
      </svg>
    </div>
  );
}
