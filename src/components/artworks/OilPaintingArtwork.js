import { useState, useEffect, useCallback } from "react";

function OilPaintingArtwork({ onReset }) {
    const [isHovering, setIsHovering] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
    const [blurAmount, setBlurAmount] = useState(0);

    const resetArtwork = useCallback(() => {
        setBlurAmount(0);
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

        if (isHovering) {
            // Animate blur in
            const animateIn = () => {
                setBlurAmount((prev) => {
                    const next = prev + 0.5;
                    if (next < 8) {
                        animationFrame = requestAnimationFrame(animateIn);
                    }
                    return Math.min(next, 8);
                });
            };
            animationFrame = requestAnimationFrame(animateIn);
        } else {
            // Animate blur out
            const animateOut = () => {
                setBlurAmount((prev) => {
                    const next = prev - 0.5;
                    if (next > 0) {
                        animationFrame = requestAnimationFrame(animateOut);
                    }
                    return Math.max(next, 0);
                });
            };
            animationFrame = requestAnimationFrame(animateOut);
        }

        return () => {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
        };
    }, [isHovering]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePos({ x, y });
    };

    return (
        <div className="interactive-artwork oil-painting-artwork">
            <div
                className="oil-painting-container"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                onMouseMove={handleMouseMove}
            >
                {/* Sky gradient */}
                <div
                    className="painting-layer"
                    style={{
                        background: `
              linear-gradient(180deg,
                #f4d03f 0%,
                #f5ab35 8%,
                #e88a3c 15%,
                #d4697a 25%,
                #8e6aae 40%,
                #5d6baf 55%,
                #3a5a8c 70%,
                #2a4a6c 100%
              )
            `,
                    }}
                />

                {/* Sun glow */}
                <div
                    className="painting-layer"
                    style={{
                        background: `
              radial-gradient(
                ellipse 30% 20% at 50% 25%,
                rgba(255, 240, 180, 0.9) 0%,
                rgba(255, 200, 100, 0.6) 30%,
                rgba(255, 150, 80, 0.3) 50%,
                transparent 70%
              )
            `,
                    }}
                />

                {/* Ocean base */}
                <div
                    className="painting-layer"
                    style={{
                        background: `
              linear-gradient(180deg,
                transparent 0%,
                transparent 55%,
                #1a3a5c 56%,
                #15304a 70%,
                #102538 85%,
                #0a1a28 100%
              )
            `,
                    }}
                />

                {/* Water reflections */}
                <div
                    className="painting-layer"
                    style={{
                        background: `
              linear-gradient(180deg,
                transparent 0%,
                transparent 55%,
                rgba(255, 200, 100, 0.3) 56%,
                rgba(255, 150, 80, 0.2) 60%,
                rgba(200, 100, 80, 0.15) 65%,
                transparent 75%
              )
            `,
                    }}
                />

                {/* Distant waves */}
                <svg
                    className="painting-layer"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    style={{ opacity: 0.4 }}
                >
                    <path
                        d="M0 58 Q10 56, 20 58 T40 58 T60 58 T80 58 T100 58 L100 60 L0 60 Z"
                        fill="#2a5a7c"
                    />
                    <path
                        d="M0 62 Q15 60, 25 62 T50 62 T75 62 T100 62 L100 65 L0 65 Z"
                        fill="#1a4a6c"
                    />
                    <path
                        d="M0 68 Q12 66, 30 68 T55 68 T80 68 T100 68 L100 72 L0 72 Z"
                        fill="#15405c"
                    />
                </svg>

                {/* Light sparkles on water */}
                <div
                    className="painting-layer"
                    style={{
                        background: `
              radial-gradient(ellipse 2% 1% at 45% 60%, rgba(255,255,200,0.8) 0%, transparent 100%),
              radial-gradient(ellipse 1.5% 0.8% at 52% 62%, rgba(255,255,200,0.6) 0%, transparent 100%),
              radial-gradient(ellipse 1% 0.5% at 48% 65%, rgba(255,255,200,0.5) 0%, transparent 100%),
              radial-gradient(ellipse 2% 1% at 55% 58%, rgba(255,255,200,0.7) 0%, transparent 100%),
              radial-gradient(ellipse 1% 0.5% at 42% 63%, rgba(255,255,200,0.4) 0%, transparent 100%)
            `,
                    }}
                />

                {/* Blur overlay that follows mouse */}
                <div
                    className="painting-layer blur-layer"
                    style={{
                        background: `
              radial-gradient(
                circle at ${mousePos.x}% ${mousePos.y}%,
                rgba(100, 160, 200, 0.6) 0%,
                rgba(60, 100, 140, 0.4) 25%,
                transparent 50%
              )
            `,
                        filter: `blur(${blurAmount * 2}px)`,
                        opacity: blurAmount / 6,
                    }}
                />

                {/* Oil paint texture overlay */}
                <div className="painting-layer texture-layer" />
            </div>
            <p className="interaction-instruction">
                Hover to see the water-like blur effect
            </p>
        </div>
    );
}

export default OilPaintingArtwork;
