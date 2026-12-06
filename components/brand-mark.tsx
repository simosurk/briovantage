export function BrandMark({
  className = "logo-mark",
  size = 28,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" fill="#0E1218" />
      <path d="M7 8 L16 24 L25 8" stroke="#F4F1EA" strokeWidth="2.25" />
      <rect x="14" y="7" width="4" height="4" fill="#E8FF47" />
    </svg>
  );
}
