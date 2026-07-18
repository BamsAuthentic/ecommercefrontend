function PaymentMethodIcon({ methodId, size = 32 }) {
  switch (methodId) {
    case "orange_money":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="10" fill="#FF7900" />
          <circle cx="16" cy="24" r="10" fill="white" opacity="0.25" />
          <circle cx="24" cy="24" r="10" fill="white" opacity="0.45" />
          <circle cx="32" cy="24" r="10" fill="white" />
          <text x="32" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FF7900">
            $
          </text>
        </svg>
      );

    case "wave":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="10" fill="#00A859" />
          <g transform="translate(24, 24)">
            <path
              d="M-10,-6 C-6,-12 2,-12 6,-6 C8,-3 8,3 6,6 C2,12 -6,12 -10,6"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="0" cy="0" r="4" fill="white" />
          </g>
        </svg>
      );

    case "free_money":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="10" fill="#E2001A" />
          <g transform="translate(24, 20)">
            <rect x="-12" y="-2" width="24" height="16" rx="3" fill="white" />
            <rect x="-8" y="2" width="16" height="3" rx="1.5" fill="#E2001A" />
            <circle cx="0" cy="8" r="2" fill="#E2001A" />
          </g>
        </svg>
      );

    case "carte":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="10" fill="#1A1F71" />
          <g transform="translate(12, 18)">
            <rect x="0" y="0" width="24" height="15" rx="2" fill="white" />
            <rect x="0" y="0" width="24" height="5" rx="0" fill="#2563eb" />
            <circle cx="16" cy="9" r="4" fill="#F7B600" />
            <circle cx="10" cy="9" r="4" fill="#E2001A" opacity="0.7" />
          </g>
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="10" fill="#e2e8f0" />
          <text x="24" y="28" textAnchor="middle" fontSize="16" fill="#64748b">?</text>
        </svg>
      );
  }
}

export default PaymentMethodIcon;
