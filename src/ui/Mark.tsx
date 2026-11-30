/* Offset-bars mark from the approved Neue 1.0 site lockup. */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-5 -5 110 110" aria-hidden="true" focusable="false">
      <g transform="skewX(-10) translate(9 0)" fill="currentColor">
        <rect x="4" y="22" width="64" height="24" />
        <rect x="32" y="54" width="64" height="24" />
      </g>
    </svg>
  );
}
