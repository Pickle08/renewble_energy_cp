export default function Logo({ size = 48, className = "" }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
            className={className}>
            <rect width="48" height="48" rx="14" fill="#145246" />
            <path d="M14 34c0-11 6-19 18-20 1 12-7 20-18 20Z" fill="#81d4ba" />
            <path
                d="M32 14c1 12-7 20-18 20"
                stroke="#d7f4e8"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <path
                d="M14 34c2-6 7-10 13-12"
                stroke="#d7f4e8"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}
