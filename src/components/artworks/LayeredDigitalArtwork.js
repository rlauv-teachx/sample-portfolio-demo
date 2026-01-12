import { useState, useEffect, useCallback } from "react";

function LayeredDigitalArtwork({ layers, onReset }) {
    const [isHovering, setIsHovering] = useState(false);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });

    const defaultLayers = [
        { name: "background", color: "#1a1a2e", zIndex: 0 },
        { name: "buildings-back", color: "#16213e", zIndex: 1 },
        { name: "buildings-mid", color: "#0f3460", zIndex: 2 },
        { name: "buildings-front", color: "#533483", zIndex: 3 },
        { name: "figures", color: "#e94560", zIndex: 4 },
    ];

    const artworkLayers = layers || defaultLayers;

    const resetArtwork = useCallback(() => {
        setRotation({ x: 0, y: 0 });
        setIsHovering(false);
    }, []);

    // Expose reset function to parent
    useEffect(() => {
        if (onReset) {
            onReset(resetArtwork);
        }
    }, [onReset, resetArtwork]);

    useEffect(() => {
        let animationFrame;

        if (!isHovering) {
            // Animate back to flat
            const animateReset = () => {
                setRotation((prev) => {
                    const newX = prev.x * 0.9;
                    const newY = prev.y * 0.9;
                    if (Math.abs(newX) > 0.1 || Math.abs(newY) > 0.1) {
                        animationFrame = requestAnimationFrame(animateReset);
                    }
                    return { x: newX, y: newY };
                });
            };
            animationFrame = requestAnimationFrame(animateReset);
        }

        return () => {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
        };
    }, [isHovering]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        // Calculate rotation based on mouse position
        setRotation({
            x: y * -20, // Rotate around X axis based on Y position
            y: x * 20, // Rotate around Y axis based on X position
        });
    };

    // Layer content definitions with SVG elements
    const layerContent = [
        // Layer 0: Night sky background
        <svg
            key="sky"
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
        >
            <defs>
                <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0a0a1a" />
                    <stop offset="50%" stopColor="#1a1a3a" />
                    <stop offset="100%" stopColor="#2a2a4a" />
                </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#skyGrad)" />
            {/* Stars */}
            <circle cx="50" cy="30" r="1" fill="#fff" opacity="0.8" />
            <circle cx="120" cy="50" r="1.5" fill="#fff" opacity="0.6" />
            <circle cx="200" cy="25" r="1" fill="#fff" opacity="0.9" />
            <circle cx="280" cy="45" r="1.2" fill="#fff" opacity="0.7" />
            <circle cx="350" cy="35" r="1" fill="#fff" opacity="0.5" />
            <circle cx="80" cy="70" r="0.8" fill="#fff" opacity="0.6" />
            <circle cx="320" cy="60" r="1.3" fill="#fff" opacity="0.8" />
            {/* Moon */}
            <circle cx="320" cy="60" r="20" fill="#f0e6d3" opacity="0.9" />
            <circle cx="325" cy="55" r="18" fill="#0a0a1a" opacity="0.3" />
        </svg>,

        // Layer 1: Distant buildings
        <svg
            key="distant"
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
        >
            <rect x="0" y="180" width="400" height="120" fill="#12122a" />
            <rect x="20" y="140" width="40" height="160" fill="#1a1a35" />
            <rect x="70" y="160" width="30" height="140" fill="#181830" />
            <rect x="110" y="130" width="50" height="170" fill="#1a1a35" />
            <rect x="180" y="150" width="35" height="150" fill="#161628" />
            <rect x="230" y="120" width="45" height="180" fill="#1a1a35" />
            <rect x="290" y="145" width="40" height="155" fill="#181830" />
            <rect x="340" y="135" width="60" height="165" fill="#1a1a35" />
            {/* Distant windows */}
            <rect
                x="30"
                y="150"
                width="3"
                height="4"
                fill="#ffcc66"
                opacity="0.3"
            />
            <rect
                x="45"
                y="165"
                width="3"
                height="4"
                fill="#ffcc66"
                opacity="0.2"
            />
            <rect
                x="125"
                y="145"
                width="3"
                height="4"
                fill="#66ccff"
                opacity="0.3"
            />
            <rect
                x="245"
                y="140"
                width="3"
                height="4"
                fill="#ffcc66"
                opacity="0.25"
            />
        </svg>,

        // Layer 2: Mid-ground buildings
        <svg
            key="mid"
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
        >
            <rect x="0" y="200" width="400" height="100" fill="#1f1f3d" />
            <rect x="10" y="120" width="60" height="180" fill="#252545" />
            <rect x="85" y="140" width="45" height="160" fill="#2a2a4a" />
            <rect x="150" y="100" width="70" height="200" fill="#252545" />
            <rect x="240" y="130" width="55" height="170" fill="#2a2a4a" />
            <rect x="310" y="110" width="90" height="190" fill="#252545" />
            {/* Windows */}
            {[...Array(8)].map((_, i) => (
                <rect
                    key={`w1-${i}`}
                    x={25 + (i % 4) * 12}
                    y={135 + Math.floor(i / 4) * 25}
                    width="6"
                    height="10"
                    fill="#ffdd77"
                    opacity="0.6"
                />
            ))}
            {[...Array(12)].map((_, i) => (
                <rect
                    key={`w2-${i}`}
                    x={160 + (i % 5) * 12}
                    y={115 + Math.floor(i / 5) * 20}
                    width="6"
                    height="12"
                    fill="#77ddff"
                    opacity="0.5"
                />
            ))}
            {[...Array(10)].map((_, i) => (
                <rect
                    key={`w3-${i}`}
                    x={320 + (i % 6) * 12}
                    y={125 + Math.floor(i / 6) * 22}
                    width="6"
                    height="10"
                    fill="#ffcc66"
                    opacity="0.55"
                />
            ))}
        </svg>,

        // Layer 3: Foreground buildings
        <svg
            key="front"
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
        >
            <rect x="-20" y="180" width="100" height="120" fill="#353560" />
            <rect x="90" y="160" width="80" height="140" fill="#3a3a65" />
            <rect x="200" y="140" width="90" height="160" fill="#353560" />
            <rect x="320" y="170" width="100" height="130" fill="#3a3a65" />
            {/* Lit windows */}
            {[...Array(6)].map((_, i) => (
                <rect
                    key={`fw1-${i}`}
                    x={(i % 3) * 20 + 5}
                    y={195 + Math.floor(i / 3) * 30}
                    width="10"
                    height="15"
                    fill="#ffee88"
                    opacity="0.8"
                />
            ))}
            {[...Array(8)].map((_, i) => (
                <rect
                    key={`fw2-${i}`}
                    x={105 + (i % 4) * 18}
                    y={175 + Math.floor(i / 4) * 28}
                    width="10"
                    height="16"
                    fill="#88ddff"
                    opacity="0.75"
                />
            ))}
            {[...Array(9)].map((_, i) => (
                <rect
                    key={`fw3-${i}`}
                    x={215 + (i % 5) * 16}
                    y={155 + Math.floor(i / 5) * 25}
                    width="9"
                    height="14"
                    fill="#ffdd66"
                    opacity="0.7"
                />
            ))}
        </svg>,

        // Layer 4: Street level with figures
        <svg
            key="street"
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
        >
            {/* Street */}
            <rect x="0" y="260" width="400" height="40" fill="#1a1a2e" />
            {/* Street lights glow */}
            <ellipse
                cx="100"
                cy="265"
                rx="40"
                ry="15"
                fill="#ffcc44"
                opacity="0.15"
            />
            <ellipse
                cx="300"
                cy="265"
                rx="40"
                ry="15"
                fill="#ffcc44"
                opacity="0.15"
            />
            {/* Light poles */}
            <rect x="98" y="200" width="4" height="65" fill="#2a2a3a" />
            <circle cx="100" cy="200" r="6" fill="#ffdd66" opacity="0.9" />
            <rect x="298" y="200" width="4" height="65" fill="#2a2a3a" />
            <circle cx="300" cy="200" r="6" fill="#ffdd66" opacity="0.9" />
            {/* Walking figures silhouettes */}
            <ellipse
                cx="150"
                cy="280"
                rx="8"
                ry="3"
                fill="#0a0a15"
                opacity="0.5"
            />
            <path
                d="M145 280 L147 260 L150 255 L153 260 L155 280"
                fill="#1a1a2e"
            />
            <circle cx="150" cy="250" r="5" fill="#1a1a2e" />
            <ellipse
                cx="220"
                cy="282"
                rx="6"
                ry="2"
                fill="#0a0a15"
                opacity="0.5"
            />
            <path
                d="M216 282 L218 265 L220 261 L222 265 L224 282"
                fill="#252535"
            />
            <circle cx="220" cy="257" r="4" fill="#252535" />
            <ellipse
                cx="350"
                cy="278"
                rx="10"
                ry="3"
                fill="#0a0a15"
                opacity="0.5"
            />
            <path
                d="M343 278 L346 255 L350 250 L354 255 L357 278"
                fill="#1f1f30"
            />
            <circle cx="350" cy="245" r="6" fill="#1f1f30" />
        </svg>,
    ];

    return (
        <div className="interactive-artwork layered-digital-artwork">
            <div
                className="layers-container"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                onMouseMove={handleMouseMove}
                style={{
                    perspective: "1000px",
                }}
            >
                <div
                    className="layers-wrapper"
                    style={{
                        transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                        transformStyle: "preserve-3d",
                        transition: isHovering
                            ? "none"
                            : "transform 0.3s ease-out",
                    }}
                >
                    {artworkLayers.map((layer, index) => (
                        <div
                            key={layer.name}
                            className="artwork-layer"
                            style={{
                                transform: `translateZ(${index * 20}px)`,
                                zIndex: layer.zIndex,
                            }}
                        >
                            {layerContent[index]}
                        </div>
                    ))}
                </div>
            </div>
            <p className="interaction-instruction">
                Hover and move mouse to see 3D layer effect
            </p>
        </div>
    );
}

export default LayeredDigitalArtwork;
