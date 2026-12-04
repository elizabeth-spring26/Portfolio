/**
 * Shared SVG filters for the hand-painted look. Rendered once per page; every
 * scene references them by id. `wc` wobbles edges like wet paint, `wc-soft`
 * adds a soft bleed, `haze` blurs distant layers into mist.
 */
export function WatercolorDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <filter id="wc" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" result="wobble" />
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="3" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.1" result="grainAlpha" />
          <feComposite in="wobble" in2="grainAlpha" operator="in" />
        </filter>
        <filter id="wc-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" result="wobble" />
          <feGaussianBlur in="wobble" stdDeviation="1.6" />
        </filter>
        <filter id="haze" x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="cloud" x="-30%" y="-60%" width="160%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="5" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" result="wobble" />
          <feGaussianBlur in="wobble" stdDeviation="6" />
        </filter>
        <radialGradient id="glow">
          <stop offset="0%" stopColor="#ffb562" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#e8873a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#d9772b" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
