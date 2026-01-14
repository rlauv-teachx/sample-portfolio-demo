import { useParams, Link } from "react-router-dom";
import { useState, useRef, useEffect, useCallback } from "react";
import artworks from "../data/artworks";

// Charcoal Smear Effect Component - True smudge tool
function CharcoalCanvas({ imageSrc, title }) {
    const canvasRef = useRef(null);
    const originalImageRef = useRef(null);
    const originalDataRef = useRef(null);
    const [isSmearing, setIsSmearing] = useState(false);
    const lastPosRef = useRef({ x: 0, y: 0 });
    const smudgeBufferRef = useRef(null); // Holds picked up "paint"
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            originalImageRef.current = img;
            const canvas = canvasRef.current;
            if (canvas) {
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0);
                originalDataRef.current = ctx.getImageData(
                    0,
                    0,
                    canvas.width,
                    canvas.height,
                );
                setIsLoaded(true);
            }
        };
        img.src = imageSrc;
    }, [imageSrc]);

    const reset = useCallback(() => {
        const canvas = canvasRef.current;
        if (canvas && originalDataRef.current) {
            const ctx = canvas.getContext("2d");
            ctx.putImageData(originalDataRef.current, 0, 0);
        }
        smudgeBufferRef.current = null;
    }, []);

    const getCanvasCoords = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY,
        };
    };

    // Sample pixels in a circular brush area
    const sampleBrush = useCallback((ctx, x, y, radius) => {
        const canvas = canvasRef.current;
        const width = canvas.width;
        const height = canvas.height;
        const diameter = radius * 2;

        // Create buffer to hold sampled colors with weights
        const buffer = [];

        const imageData = ctx.getImageData(
            Math.max(0, Math.floor(x - radius)),
            Math.max(0, Math.floor(y - radius)),
            Math.min(diameter, width - (x - radius)),
            Math.min(diameter, height - (y - radius)),
        );

        const data = imageData.data;
        const sampleWidth = imageData.width;

        for (let py = 0; py < imageData.height; py++) {
            for (let px = 0; px < sampleWidth; px++) {
                const dx = px - radius;
                const dy = py - radius;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < radius) {
                    const idx = (py * sampleWidth + px) * 4;
                    const weight = 1 - dist / radius; // Falloff from center
                    buffer.push({
                        r: data[idx],
                        g: data[idx + 1],
                        b: data[idx + 2],
                        weight: weight * weight, // Quadratic falloff
                        localX: px,
                        localY: py,
                    });
                }
            }
        }

        return { buffer, radius, width: sampleWidth, height: imageData.height };
    }, []);

    // Smudge: blend picked-up paint with canvas, then pick up new paint
    const smudge = useCallback(
        (fromX, fromY, toX, toY) => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            const ctx = canvas.getContext("2d");
            const width = canvas.width;
            const height = canvas.height;
            const brushRadius = 20;
            const smudgeStrength = 0.5; // How much old paint carries over
            const pickupStrength = 0.6; // How much new paint is picked up

            // Interpolate between from and to for smooth strokes
            const dx = toX - fromX;
            const dy = toY - fromY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const steps = Math.max(1, Math.floor(dist / 3));

            for (let step = 0; step <= steps; step++) {
                const t = steps > 0 ? step / steps : 0;
                const cx = fromX + dx * t;
                const cy = fromY + dy * t;

                // Get current canvas state
                const x1 = Math.max(0, Math.floor(cx - brushRadius));
                const y1 = Math.max(0, Math.floor(cy - brushRadius));
                const x2 = Math.min(width, Math.ceil(cx + brushRadius));
                const y2 = Math.min(height, Math.ceil(cy + brushRadius));

                const imageData = ctx.getImageData(x1, y1, x2 - x1, y2 - y1);
                const data = imageData.data;
                const imgWidth = imageData.width;

                // If we have a smudge buffer, apply it
                if (smudgeBufferRef.current) {
                    const buffer = smudgeBufferRef.current;

                    for (let py = 0; py < imageData.height; py++) {
                        for (let px = 0; px < imgWidth; px++) {
                            const worldX = x1 + px;
                            const worldY = y1 + py;
                            const distFromCenter = Math.sqrt(
                                (worldX - cx) ** 2 + (worldY - cy) ** 2,
                            );

                            if (distFromCenter < brushRadius) {
                                const falloff =
                                    1 - distFromCenter / brushRadius;
                                const strength =
                                    falloff * falloff * smudgeStrength;

                                // Find corresponding pixel in buffer
                                const bufferX = Math.floor(
                                    (px * buffer.width) / imgWidth,
                                );
                                const bufferY = Math.floor(
                                    (py * buffer.height) / imageData.height,
                                );

                                // Average nearby buffer pixels for smoother result
                                let bufferR = 0,
                                    bufferG = 0,
                                    bufferB = 0,
                                    totalWeight = 0;

                                for (const sample of buffer.buffer) {
                                    const sampleDist = Math.sqrt(
                                        (sample.localX - bufferX) ** 2 +
                                            (sample.localY - bufferY) ** 2,
                                    );
                                    if (sampleDist < buffer.radius * 0.5) {
                                        const w =
                                            sample.weight *
                                            (1 -
                                                sampleDist /
                                                    (buffer.radius * 0.5));
                                        bufferR += sample.r * w;
                                        bufferG += sample.g * w;
                                        bufferB += sample.b * w;
                                        totalWeight += w;
                                    }
                                }

                                if (totalWeight > 0) {
                                    bufferR /= totalWeight;
                                    bufferG /= totalWeight;
                                    bufferB /= totalWeight;

                                    const idx = (py * imgWidth + px) * 4;

                                    // Blend buffer color with canvas
                                    data[idx] =
                                        data[idx] * (1 - strength) +
                                        bufferR * strength;
                                    data[idx + 1] =
                                        data[idx + 1] * (1 - strength) +
                                        bufferG * strength;
                                    data[idx + 2] =
                                        data[idx + 2] * (1 - strength) +
                                        bufferB * strength;
                                }
                            }
                        }
                    }

                    ctx.putImageData(imageData, x1, y1);
                }

                // Pick up new paint from current position (mix with existing buffer)
                const newSample = sampleBrush(ctx, cx, cy, brushRadius);

                if (smudgeBufferRef.current) {
                    // Blend old buffer with new sample
                    const oldBuffer = smudgeBufferRef.current.buffer;
                    const newBuffer = newSample.buffer;

                    for (
                        let i = 0;
                        i < Math.min(oldBuffer.length, newBuffer.length);
                        i++
                    ) {
                        oldBuffer[i].r =
                            oldBuffer[i].r * (1 - pickupStrength) +
                            newBuffer[i].r * pickupStrength;
                        oldBuffer[i].g =
                            oldBuffer[i].g * (1 - pickupStrength) +
                            newBuffer[i].g * pickupStrength;
                        oldBuffer[i].b =
                            oldBuffer[i].b * (1 - pickupStrength) +
                            newBuffer[i].b * pickupStrength;
                    }
                } else {
                    smudgeBufferRef.current = newSample;
                }
            }
        },
        [sampleBrush],
    );

    const handleMouseDown = (e) => {
        setIsSmearing(true);
        const coords = getCanvasCoords(e);
        lastPosRef.current = coords;

        // Initial pickup
        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext("2d");
            smudgeBufferRef.current = sampleBrush(ctx, coords.x, coords.y, 20);
        }
    };

    const handleMouseMove = (e) => {
        if (!isSmearing) return;
        const coords = getCanvasCoords(e);
        smudge(lastPosRef.current.x, lastPosRef.current.y, coords.x, coords.y);
        lastPosRef.current = coords;
    };

    const handleMouseUp = () => {
        setIsSmearing(false);
        smudgeBufferRef.current = null; // Release the picked-up paint
    };

    return (
        <div className="charcoal-canvas-container">
            <canvas
                ref={canvasRef}
                className="charcoal-canvas artwork-image"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                style={{ cursor: isSmearing ? "crosshair" : "pointer" }}
            />
            {!isLoaded && <div className="loading-overlay">Loading...</div>}
            <p className="effect-hint">
                🖱️ Click and drag to smudge the charcoal
            </p>
            <button className="reset-button" onClick={reset}>
                ↺ Reset Artwork
            </button>
        </div>
    );
}

// Oil Paint Water Blur Effect Component - Localized fluid distortion near cursor
function OilCanvas({ imageSrc, title }) {
    const canvasRef = useRef(null);
    const originalImageRef = useRef(null);
    const originalDataRef = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
    const [ripples, setRipples] = useState([]);
    const animationRef = useRef(null);

    useEffect(() => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            originalImageRef.current = img;
            const canvas = canvasRef.current;
            if (canvas) {
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0);
                originalDataRef.current = ctx.getImageData(
                    0,
                    0,
                    canvas.width,
                    canvas.height,
                );
                setIsLoaded(true);
            }
        };
        img.src = imageSrc;
    }, [imageSrc]);

    const getCanvasCoords = (e) => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: -100, y: -100 };
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY,
        };
    };

    // Apply localized fluid distortion effect
    const applyFluidEffect = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas || !originalDataRef.current) return;

        const ctx = canvas.getContext("2d");
        const width = canvas.width;
        const height = canvas.height;
        const srcData = originalDataRef.current.data;
        const destData = ctx.createImageData(width, height);
        const dest = destData.data;

        // Copy original data
        for (let i = 0; i < srcData.length; i++) {
            dest[i] = srcData[i];
        }

        // Apply fluid distortion for each active ripple
        ripples.forEach((ripple) => {
            const { x: cx, y: cy, radius, strength, color } = ripple;
            const effectRadius = radius;

            for (
                let py = Math.max(0, Math.floor(cy - effectRadius));
                py < Math.min(height, Math.ceil(cy + effectRadius));
                py++
            ) {
                for (
                    let px = Math.max(0, Math.floor(cx - effectRadius));
                    px < Math.min(width, Math.ceil(cx + effectRadius));
                    px++
                ) {
                    const dx = px - cx;
                    const dy = py - cy;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < effectRadius && dist > 0) {
                        // Fluid-like wave distortion
                        const wave =
                            Math.sin(dist * 0.3 - ripple.phase) * strength;
                        const falloff = 1 - dist / effectRadius;
                        const displacement = wave * falloff * falloff;

                        // Displace pixel sampling position
                        const srcX = Math.round(
                            px + (dx / dist) * displacement,
                        );
                        const srcY = Math.round(
                            py + (dy / dist) * displacement,
                        );

                        if (
                            srcX >= 0 &&
                            srcX < width &&
                            srcY >= 0 &&
                            srcY < height
                        ) {
                            const destIdx = (py * width + px) * 4;
                            const srcIdx = (srcY * width + srcX) * 4;

                            // Sample and blend with slight color tinting
                            const blend = falloff * 0.3;
                            dest[destIdx] =
                                srcData[srcIdx] * (1 - blend) + color.r * blend;
                            dest[destIdx + 1] =
                                srcData[srcIdx + 1] * (1 - blend) +
                                color.g * blend;
                            dest[destIdx + 2] =
                                srcData[srcIdx + 2] * (1 - blend) +
                                color.b * blend;
                            dest[destIdx + 3] = srcData[srcIdx + 3];
                        }
                    }
                }
            }
        });

        ctx.putImageData(destData, 0, 0);
    }, [ripples]);

    // Animation loop for ripples
    useEffect(() => {
        if (ripples.length === 0) {
            // Reset to original when no ripples
            if (canvasRef.current && originalDataRef.current) {
                const ctx = canvasRef.current.getContext("2d");
                ctx.putImageData(originalDataRef.current, 0, 0);
            }
            return;
        }

        const animate = () => {
            setRipples((prev) => {
                const updated = prev
                    .map((r) => ({
                        ...r,
                        phase: r.phase + 0.15,
                        radius: r.radius + 0.8,
                        strength: r.strength * 0.96,
                    }))
                    .filter((r) => r.strength > 0.5);
                return updated;
            });
            animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);
        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [ripples.length]);

    // Apply effect when ripples change
    useEffect(() => {
        if (ripples.length > 0) {
            applyFluidEffect();
        }
    }, [ripples, applyFluidEffect]);

    const handleMouseMove = (e) => {
        const coords = getCanvasCoords(e);
        setMousePos(coords);

        // Sample color at cursor
        if (originalDataRef.current && canvasRef.current) {
            const width = canvasRef.current.width;
            const idx =
                (Math.floor(coords.y) * width + Math.floor(coords.x)) * 4;
            const data = originalDataRef.current.data;
            const color = {
                r: data[idx] || 100,
                g: data[idx + 1] || 150,
                b: data[idx + 2] || 200,
            };

            // Add new ripple occasionally
            if (Math.random() < 0.15) {
                setRipples((prev) => [
                    ...prev.slice(-8),
                    {
                        x: coords.x,
                        y: coords.y,
                        radius: 15,
                        strength: 12,
                        phase: 0,
                        color,
                    },
                ]);
            }
        }
    };

    const handleMouseLeave = () => {
        setMousePos({ x: -100, y: -100 });
    };

    const reset = useCallback(() => {
        setRipples([]);
        if (canvasRef.current && originalDataRef.current) {
            const ctx = canvasRef.current.getContext("2d");
            ctx.putImageData(originalDataRef.current, 0, 0);
        }
    }, []);

    return (
        <div className="oil-canvas-container">
            <div className="oil-canvas-wrapper">
                <canvas
                    ref={canvasRef}
                    className="oil-canvas artwork-image"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                />
                {!isLoaded && <div className="loading-overlay">Loading...</div>}
                {/* Cursor indicator */}
                {mousePos.x > 0 && (
                    <div
                        className="fluid-cursor"
                        style={{
                            left: `${(mousePos.x / (canvasRef.current?.width || 1)) * 100}%`,
                            top: `${(mousePos.y / (canvasRef.current?.height || 1)) * 100}%`,
                        }}
                    />
                )}
            </div>
            <p className="effect-hint">
                💧 Move cursor over the painting to create fluid ripples
            </p>
            <button className="reset-button" onClick={reset}>
                ↺ Reset Artwork
            </button>
        </div>
    );
}

// Digital Layers 3D Effect Component - Fixed positioning
function DigitalLayersCanvas({ artwork }) {
    const [rotation, setRotation] = useState({ x: 0, y: 0 });
    const [isHolding, setIsHolding] = useState(false);
    const containerRef = useRef(null);
    const layers = artwork.layers || [];

    const handleMouseDown = (e) => {
        e.preventDefault();
        setIsHolding(true);
    };

    const handleMouseUp = () => {
        setIsHolding(false);
    };

    const handleMouseMove = (e) => {
        if (!isHolding || !containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        setRotation({
            x: y * -25, // Vertical mouse movement -> X rotation
            y: x * 25, // Horizontal mouse movement -> Y rotation
        });
    };

    const handleMouseLeave = () => {
        if (isHolding) {
            setIsHolding(false);
        }
    };

    const reset = () => {
        setRotation({ x: 0, y: 0 });
        setIsHolding(false);
    };

    // Calculate depth spacing based on number of layers
    const maxDepth =
        layers.length > 0 ? Math.max(...layers.map((l) => l.depth)) : 0;
    const depthMultiplier = maxDepth > 0 ? 20 : 0;

    return (
        <div className="digital-layers-container">
            <div
                ref={containerRef}
                className={`layers-viewport ${isHolding ? "holding" : ""}`}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <div
                    className="layers-perspective-wrapper"
                    style={{
                        transform: `perspective(800px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                        transition: isHolding
                            ? "none"
                            : "transform 0.5s ease-out",
                    }}
                >
                    {layers.length > 0 ? (
                        layers.map((layer) => (
                            <img
                                key={layer.id}
                                src={`/artworks/${artwork.id}-${layer.id}.png`}
                                alt={layer.name}
                                className="layer-img"
                                style={{
                                    transform: `translateZ(${layer.depth * depthMultiplier}px)`,
                                    zIndex: layer.depth + 1,
                                }}
                            />
                        ))
                    ) : (
                        <img
                            src={`/artworks/${artwork.id}.png`}
                            alt={artwork.title}
                            className="layer-img"
                        />
                    )}
                </div>
            </div>
            <p className="effect-hint">
                🖱️ Click and drag to view layers in 3D
            </p>
            <button className="reset-button" onClick={reset}>
                ↺ Reset Artwork
            </button>
        </div>
    );
}

function ArtworkDetail() {
    const { id } = useParams();
    const artwork = artworks.find((a) => a.id === id);

    if (!artwork) {
        return (
            <main className="artwork-detail-page">
                <Link to="/artworks" className="back-link">
                    &larr; Back to Artworks
                </Link>
                <p>Artwork not found.</p>
            </main>
        );
    }

    const renderArtworkByMedium = () => {
        const imageSrc = `/artworks/${artwork.id}.png`;
        const mediumLower = artwork.medium.toLowerCase();

        if (mediumLower === "charcoal") {
            return <CharcoalCanvas imageSrc={imageSrc} title={artwork.title} />;
        } else if (mediumLower === "oil painting" || mediumLower === "oil") {
            return <OilCanvas imageSrc={imageSrc} title={artwork.title} />;
        } else if (mediumLower === "digital") {
            return <DigitalLayersCanvas artwork={artwork} />;
        } else {
            // Default display for other mediums
            return (
                <div className="default-canvas-container">
                    <img
                        src={imageSrc}
                        alt={artwork.title}
                        className="artwork-image"
                    />
                </div>
            );
        }
    };

    return (
        <main className="artwork-detail-page">
            <div className="artwork-header">
                <Link to="/artworks" className="back-link">
                    &larr; Back to Artworks
                </Link>
            </div>

            <article
                className="artwork-detail"
                data-medium={artwork.medium.toLowerCase()}
            >
                <div className="interactive-canvas-container">
                    {renderArtworkByMedium()}
                </div>

                <h1>{artwork.title}</h1>

                <div className="details">
                    <p>
                        <strong>Medium:</strong> {artwork.medium}
                    </p>
                    <p>
                        <strong>Year:</strong> {artwork.year || "—"}
                    </p>
                    <p>
                        <strong>Description:</strong>
                    </p>
                    <p>{artwork.description || "No description available."}</p>
                </div>
            </article>
        </main>
    );
}

export default ArtworkDetail;
