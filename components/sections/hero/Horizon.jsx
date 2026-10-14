
// const path = "M-350 700 Q960 220 2270 700";
const path = "M-20 700 Q960 150 1930 700";

const HeroHorizon = () => {
    return (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden">
            <svg
                viewBox="0 0 1920 700"
                className="w-full"
                preserveAspectRatio="xMidYMid meet"
            >
                <defs>
                    <filter id="lineGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="4"  opacity="0.7"/>
                    </filter>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
                        <stop offset="15%" stopColor="#60A5FA" stopOpacity="0.15" />
                        <stop offset="35%" stopColor="#93C5FD" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
                        <stop offset="65%" stopColor="#93C5FD" stopOpacity="0.8" />
                        <stop offset="85%" stopColor="#60A5FA" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
                    </linearGradient>

                </defs>

<path
    d={path}
    fill="none"
    stroke="url(#lineGradient)"
    strokeWidth="7"
    strokeLinecap="round"
    opacity="0.6"
    filter="url(#lineGlow)"
/>

                {/* Sharp Line */}
                <path
                    d={path}
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
};

export default HeroHorizon;