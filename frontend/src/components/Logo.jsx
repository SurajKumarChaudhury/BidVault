import './Logo.css';

const Logo = () => {
    return (
        <div className="logo">
            <div className="logo-icon">
                <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    {/* Background circle with gradient */}
                    <defs>
                        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#3B82F6" />
                            <stop offset="100%" stopColor="#1D4ED8" />
                        </linearGradient>
                        <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#60A5FA" />
                            <stop offset="100%" stopColor="#3B82F6" />
                        </linearGradient>
                    </defs>

                    {/* Main circle background */}
                    <circle cx="20" cy="20" r="18" fill="url(#logoGradient)" />

                    {/* Inner glow ring */}
                    <circle cx="20" cy="20" r="14" fill="none" stroke="url(#glowGradient)" strokeWidth="1" opacity="0.5" />

                    {/* Gavel/Hammer icon - stylized */}
                    <g transform="translate(10, 10)">
                        {/* Hammer head */}
                        <rect x="6" y="4" width="12" height="5" rx="1" fill="white" transform="rotate(-45, 12, 6.5)" />

                        {/* Handle */}
                        <rect x="8" y="12" width="3" height="10" rx="1" fill="white" opacity="0.9" />

                        {/* Strike effect - ascending lines */}
                        <line x1="14" y1="14" x2="18" y2="10" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
                        <line x1="16" y1="16" x2="19" y2="13" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
                        <line x1="15" y1="18" x2="18" y2="16" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
                    </g>
                </svg>
            </div>
            <div className="logo-text">
                <span className="logo-name">BidVault</span>
                <span className="logo-tagline">Live Auctions</span>
            </div>
        </div>
    );
};

export default Logo;
