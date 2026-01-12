import { Link } from "react-router-dom";

function ArtworkPanel({ id, title, medium, interactionType }) {
    const getInteractionLabel = () => {
        switch (interactionType) {
            case "smear":
                return "Click to smear";
            case "blur":
                return "Hover to blur";
            case "layers3d":
                return "Hover for 3D";
            default:
                return "";
        }
    };

    // Thumbnail previews for each artwork type
    const renderThumbnail = () => {
        switch (interactionType) {
            case "smear":
                // Charcoal portrait thumbnail
                return (
                    <svg viewBox="0 0 300 200" className="artwork-thumbnail">
                        <rect width="300" height="200" fill="#f5f0e8" />
                        {/* Paper texture suggestion */}
                        <rect
                            width="300"
                            height="200"
                            fill="url(#paperTexture)"
                            opacity="0.3"
                        />
                        <defs>
                            <pattern
                                id="paperTexture"
                                width="4"
                                height="4"
                                patternUnits="userSpaceOnUse"
                            >
                                <rect width="4" height="4" fill="#ebe6de" />
                                <rect width="1" height="1" fill="#e0dbd3" />
                            </pattern>
                        </defs>
                        {/* Head/hair mass */}
                        <ellipse
                            cx="150"
                            cy="70"
                            rx="55"
                            ry="45"
                            fill="#2a2520"
                            opacity="0.85"
                        />
                        {/* Face */}
                        <ellipse
                            cx="150"
                            cy="95"
                            rx="40"
                            ry="50"
                            fill="#e8e0d8"
                        />
                        <ellipse
                            cx="150"
                            cy="95"
                            rx="40"
                            ry="50"
                            fill="url(#faceShade)"
                        />
                        <defs>
                            <radialGradient id="faceShade" cx="40%" cy="30%">
                                <stop offset="0%" stopColor="#f0e8e0" />
                                <stop offset="100%" stopColor="#c0b8b0" />
                            </radialGradient>
                        </defs>
                        {/* Eyes */}
                        <ellipse
                            cx="135"
                            cy="90"
                            rx="8"
                            ry="4"
                            fill="#3a3530"
                            opacity="0.6"
                        />
                        <ellipse
                            cx="165"
                            cy="90"
                            rx="8"
                            ry="4"
                            fill="#3a3530"
                            opacity="0.6"
                        />
                        {/* Nose shadow */}
                        <path
                            d="M150 95 Q153 110 150 115"
                            stroke="#6a6055"
                            strokeWidth="1.5"
                            fill="none"
                            opacity="0.5"
                        />
                        {/* Lips */}
                        <ellipse
                            cx="150"
                            cy="125"
                            rx="12"
                            ry="4"
                            fill="#5a5045"
                            opacity="0.5"
                        />
                        {/* Neck/shoulders */}
                        <path
                            d="M120 145 Q150 160 180 145 L200 200 L100 200 Z"
                            fill="#4a4540"
                            opacity="0.6"
                        />
                    </svg>
                );

            case "blur":
                // Oil seascape thumbnail
                return (
                    <svg viewBox="0 0 300 200" className="artwork-thumbnail">
                        {/* Sky gradient */}
                        <defs>
                            <linearGradient
                                id="skyGradThumb"
                                x1="0%"
                                y1="0%"
                                x2="0%"
                                y2="100%"
                            >
                                <stop offset="0%" stopColor="#f4d03f" />
                                <stop offset="15%" stopColor="#e88a3c" />
                                <stop offset="35%" stopColor="#d4697a" />
                                <stop offset="55%" stopColor="#5d6baf" />
                                <stop offset="100%" stopColor="#2a4a6c" />
                            </linearGradient>
                        </defs>
                        <rect
                            width="300"
                            height="200"
                            fill="url(#skyGradThumb)"
                        />
                        {/* Sun glow */}
                        <ellipse
                            cx="150"
                            cy="50"
                            rx="60"
                            ry="30"
                            fill="#fff0b0"
                            opacity="0.6"
                        />
                        <ellipse
                            cx="150"
                            cy="50"
                            rx="30"
                            ry="15"
                            fill="#fff8d0"
                            opacity="0.8"
                        />
                        {/* Ocean */}
                        <rect
                            x="0"
                            y="110"
                            width="300"
                            height="90"
                            fill="#1a3a5c"
                        />
                        {/* Sun reflection on water */}
                        <ellipse
                            cx="150"
                            cy="130"
                            rx="40"
                            ry="10"
                            fill="#ffcc66"
                            opacity="0.4"
                        />
                        <ellipse
                            cx="150"
                            cy="150"
                            rx="25"
                            ry="6"
                            fill="#ff9944"
                            opacity="0.3"
                        />
                        {/* Wave hints */}
                        <path
                            d="M0 125 Q30 120 60 125 T120 125 T180 125 T240 125 T300 125"
                            stroke="#2a5a7c"
                            strokeWidth="2"
                            fill="none"
                            opacity="0.5"
                        />
                        <path
                            d="M0 145 Q40 140 80 145 T160 145 T240 145 T300 145"
                            stroke="#15405c"
                            strokeWidth="2"
                            fill="none"
                            opacity="0.4"
                        />
                    </svg>
                );

            case "layers3d":
                // Urban night scene thumbnail
                return (
                    <svg viewBox="0 0 300 200" className="artwork-thumbnail">
                        {/* Night sky */}
                        <defs>
                            <linearGradient
                                id="nightSkyThumb"
                                x1="0%"
                                y1="0%"
                                x2="0%"
                                y2="100%"
                            >
                                <stop offset="0%" stopColor="#0a0a1a" />
                                <stop offset="100%" stopColor="#1a1a3a" />
                            </linearGradient>
                        </defs>
                        <rect
                            width="300"
                            height="200"
                            fill="url(#nightSkyThumb)"
                        />
                        {/* Stars */}
                        <circle
                            cx="40"
                            cy="20"
                            r="1"
                            fill="#fff"
                            opacity="0.7"
                        />
                        <circle
                            cx="100"
                            cy="35"
                            r="1.2"
                            fill="#fff"
                            opacity="0.5"
                        />
                        <circle
                            cx="200"
                            cy="15"
                            r="1"
                            fill="#fff"
                            opacity="0.8"
                        />
                        <circle
                            cx="260"
                            cy="30"
                            r="1.5"
                            fill="#fff"
                            opacity="0.6"
                        />
                        {/* Moon */}
                        <circle
                            cx="250"
                            cy="40"
                            r="15"
                            fill="#f0e6d3"
                            opacity="0.9"
                        />
                        {/* Buildings - back */}
                        <rect
                            x="10"
                            y="100"
                            width="30"
                            height="100"
                            fill="#1a1a35"
                        />
                        <rect
                            x="50"
                            y="120"
                            width="40"
                            height="80"
                            fill="#16162d"
                        />
                        <rect
                            x="100"
                            y="90"
                            width="50"
                            height="110"
                            fill="#1a1a35"
                        />
                        <rect
                            x="160"
                            y="110"
                            width="35"
                            height="90"
                            fill="#16162d"
                        />
                        <rect
                            x="210"
                            y="85"
                            width="45"
                            height="115"
                            fill="#1a1a35"
                        />
                        <rect
                            x="265"
                            y="105"
                            width="35"
                            height="95"
                            fill="#16162d"
                        />
                        {/* Buildings - front */}
                        <rect
                            x="0"
                            y="140"
                            width="60"
                            height="60"
                            fill="#2a2a4a"
                        />
                        <rect
                            x="70"
                            y="125"
                            width="55"
                            height="75"
                            fill="#252545"
                        />
                        <rect
                            x="140"
                            y="135"
                            width="70"
                            height="65"
                            fill="#2a2a4a"
                        />
                        <rect
                            x="230"
                            y="130"
                            width="70"
                            height="70"
                            fill="#252545"
                        />
                        {/* Windows */}
                        <rect
                            x="15"
                            y="150"
                            width="6"
                            height="8"
                            fill="#ffdd77"
                            opacity="0.7"
                        />
                        <rect
                            x="30"
                            y="155"
                            width="6"
                            height="8"
                            fill="#77ddff"
                            opacity="0.6"
                        />
                        <rect
                            x="85"
                            y="140"
                            width="6"
                            height="8"
                            fill="#ffcc66"
                            opacity="0.7"
                        />
                        <rect
                            x="100"
                            y="150"
                            width="6"
                            height="8"
                            fill="#ffdd77"
                            opacity="0.6"
                        />
                        <rect
                            x="155"
                            y="145"
                            width="6"
                            height="8"
                            fill="#88ddff"
                            opacity="0.7"
                        />
                        <rect
                            x="175"
                            y="155"
                            width="6"
                            height="8"
                            fill="#ffcc66"
                            opacity="0.6"
                        />
                        <rect
                            x="245"
                            y="145"
                            width="6"
                            height="8"
                            fill="#ffdd77"
                            opacity="0.7"
                        />
                        <rect
                            x="265"
                            y="150"
                            width="6"
                            height="8"
                            fill="#77ddff"
                            opacity="0.6"
                        />
                        {/* Street */}
                        <rect
                            x="0"
                            y="185"
                            width="300"
                            height="15"
                            fill="#12122a"
                        />
                        {/* Street lights */}
                        <circle
                            cx="80"
                            cy="175"
                            r="4"
                            fill="#ffdd66"
                            opacity="0.9"
                        />
                        <circle
                            cx="220"
                            cy="175"
                            r="4"
                            fill="#ffdd66"
                            opacity="0.9"
                        />
                    </svg>
                );

            default:
                return <div className="placeholder-text">[{medium}]</div>;
        }
    };

    return (
        <Link
            to={`/artworks/${id}`}
            className="artwork-panel"
            data-medium={medium}
        >
            <div className="image-placeholder">{renderThumbnail()}</div>
            <div className="artwork-info">
                <h3>{title}</h3>
                <div className="artwork-meta">
                    <span className="medium">{medium}</span>
                    {interactionType && (
                        <span className="interaction-hint">
                            {getInteractionLabel()}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}

export default ArtworkPanel;
