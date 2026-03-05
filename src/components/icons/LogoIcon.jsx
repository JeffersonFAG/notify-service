function LogoIcon() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1E3A8A" />
                    <stop offset="100%" stopColor="#FACC15" />
                </linearGradient>
            </defs>
            <rect width="36" height="36" rx="10" fill="url(#logoGrad)" />
            {/* Motorcycle silhouette simplified */}
            <circle cx="11" cy="24" r="3.5" stroke="white" strokeWidth="2" fill="none" />
            <circle cx="25" cy="24" r="3.5" stroke="white" strokeWidth="2" fill="none" />
            <path d="M11 24 L14 16 L20 16 L25 24" stroke="white" strokeWidth="2" fill="none" strokeLinejoin="round" />
            <path d="M20 16 L23 12 L27 14" stroke="white" strokeWidth="2" fill="none" strokeLinejoin="round" />
            <path d="M14 16 L18 16" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
    )
}

export default LogoIcon
