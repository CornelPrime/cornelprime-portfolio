/**
 * "iC": the initials, and an integrated circuit. The orange square is the dot
 * on the i and the pin-1 mark on a chip. Built on a 32-unit grid with 6-unit
 * strokes, so it stays crisp down to 16px.
 */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <path d="M4 13h6v15H4zM28 4H13v24h15v-6h-9V10h9z" fill="currentColor" />
      <path d="M4 4h6v6H4z" fill="#ff6a3d" />
    </svg>
  );
}
