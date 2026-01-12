import { useRef, useState, useEffect, useCallback } from "react";

function CharcoalArtwork({ onReset }) {
    const containerRef = useRef(null);
    const baseCanvasRef = useRef(null);
    const workingCanvasRef = useRef(null);
    const baseImageDataRef = useRef(null);
    const lastPosRef = useRef(null);
    const isInitializedRef = useRef(false);
    const [isDrawing, setIsDrawing] = useState(false);

    // Use seeded random for consistent texture
    const seededRandom = useCallback((seed) => {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    }, []);

    const drawBaseArtwork = useCallback(
        (canvas, w, h) => {
            const ctx = canvas.getContext("2d");

            // Background - warm paper tone
            ctx.fillStyle = "#f5f0e8";
            ctx.fillRect(0, 0, w, h);

            // Add paper texture with seeded random
            for (let i = 0; i < 3000; i++) {
                const x = seededRandom(i * 1.1) * w;
                const y = seededRandom(i * 2.2) * h;
                const gray = Math.floor(seededRandom(i * 3.3) * 30) + 220;
                ctx.fillStyle = `rgba(${gray}, ${gray - 5}, ${gray - 10}, 0.4)`;
                ctx.fillRect(x, y, 1, 1);
            }

            // Draw a portrait silhouette
            ctx.save();

            const centerX = w * 0.5;
            const centerY = h * 0.42;

            // Soft background shading
            const bgGradient = ctx.createRadialGradient(
                centerX,
                centerY,
                0,
                centerX,
                centerY,
                h * 0.5,
            );
            bgGradient.addColorStop(0, "rgba(60, 55, 50, 0.1)");
            bgGradient.addColorStop(0.5, "rgba(80, 75, 70, 0.05)");
            bgGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = bgGradient;
            ctx.fillRect(0, 0, w, h);

            // Hair - dark mass at top
            ctx.beginPath();
            ctx.ellipse(
                centerX,
                centerY - h * 0.08,
                w * 0.22,
                h * 0.18,
                0,
                0,
                Math.PI * 2,
            );
            const hairGradient = ctx.createRadialGradient(
                centerX,
                centerY - h * 0.12,
                0,
                centerX,
                centerY - h * 0.08,
                h * 0.2,
            );
            hairGradient.addColorStop(0, "rgba(35, 30, 28, 0.9)");
            hairGradient.addColorStop(0.6, "rgba(45, 40, 38, 0.8)");
            hairGradient.addColorStop(1, "rgba(60, 55, 50, 0.3)");
            ctx.fillStyle = hairGradient;
            ctx.fill();

            // Face oval - lighter area
            ctx.beginPath();
            ctx.ellipse(
                centerX,
                centerY + h * 0.05,
                w * 0.15,
                h * 0.2,
                0,
                0,
                Math.PI * 2,
            );
            const faceGradient = ctx.createRadialGradient(
                centerX - w * 0.03,
                centerY,
                0,
                centerX,
                centerY + h * 0.05,
                h * 0.22,
            );
            faceGradient.addColorStop(0, "rgba(245, 240, 232, 0.9)");
            faceGradient.addColorStop(0.5, "rgba(220, 210, 200, 0.6)");
            faceGradient.addColorStop(1, "rgba(180, 170, 160, 0.4)");
            ctx.fillStyle = faceGradient;
            ctx.fill();

            // Eye shadows
            ctx.beginPath();
            ctx.ellipse(
                centerX - w * 0.055,
                centerY + h * 0.01,
                w * 0.035,
                h * 0.015,
                0,
                0,
                Math.PI * 2,
            );
            ctx.fillStyle = "rgba(50, 45, 42, 0.5)";
            ctx.fill();

            ctx.beginPath();
            ctx.ellipse(
                centerX + w * 0.055,
                centerY + h * 0.01,
                w * 0.035,
                h * 0.015,
                0,
                0,
                Math.PI * 2,
            );
            ctx.fill();

            // Nose shadow
            ctx.beginPath();
            ctx.moveTo(centerX, centerY + h * 0.03);
            ctx.quadraticCurveTo(
                centerX + w * 0.02,
                centerY + h * 0.1,
                centerX,
                centerY + h * 0.12,
            );
            ctx.strokeStyle = "rgba(60, 55, 50, 0.4)";
            ctx.lineWidth = 2;
            ctx.stroke();

            // Lips
            ctx.beginPath();
            ctx.ellipse(
                centerX,
                centerY + h * 0.17,
                w * 0.04,
                h * 0.012,
                0,
                0,
                Math.PI * 2,
            );
            ctx.fillStyle = "rgba(70, 60, 58, 0.5)";
            ctx.fill();

            // Neck and shoulders
            ctx.beginPath();
            ctx.moveTo(centerX - w * 0.08, centerY + h * 0.25);
            ctx.quadraticCurveTo(
                centerX,
                centerY + h * 0.35,
                centerX + w * 0.08,
                centerY + h * 0.25,
            );
            ctx.lineTo(centerX + w * 0.12, h);
            ctx.lineTo(centerX - w * 0.12, h);
            ctx.closePath();
            const neckGradient = ctx.createLinearGradient(
                centerX,
                centerY + h * 0.25,
                centerX,
                h,
            );
            neckGradient.addColorStop(0, "rgba(200, 190, 180, 0.5)");
            neckGradient.addColorStop(1, "rgba(160, 150, 140, 0.3)");
            ctx.fillStyle = neckGradient;
            ctx.fill();

            // Shoulder hints
            ctx.beginPath();
            ctx.moveTo(0, h * 0.85);
            ctx.quadraticCurveTo(
                centerX * 0.5,
                h * 0.7,
                centerX - w * 0.1,
                h * 0.75,
            );
            ctx.lineTo(centerX - w * 0.1, h);
            ctx.lineTo(0, h);
            ctx.closePath();
            ctx.fillStyle = "rgba(55, 50, 48, 0.6)";
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(w, h * 0.85);
            ctx.quadraticCurveTo(
                centerX * 1.5,
                h * 0.7,
                centerX + w * 0.1,
                h * 0.75,
            );
            ctx.lineTo(centerX + w * 0.1, h);
            ctx.lineTo(w, h);
            ctx.closePath();
            ctx.fillStyle = "rgba(55, 50, 48, 0.6)";
            ctx.fill();

            ctx.restore();

            // Add charcoal texture strokes with seeded random
            for (let i = 0; i < 150; i++) {
                const x = seededRandom(i * 4.4) * w;
                const y = seededRandom(i * 5.5) * h;
                const len = seededRandom(i * 6.6) * 15 + 5;
                const angle = seededRandom(i * 7.7) * Math.PI;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(
                    x + Math.cos(angle) * len,
                    y + Math.sin(angle) * len,
                );
                ctx.strokeStyle = `rgba(40, 35, 32, ${seededRandom(i * 8.8) * 0.1})`;
                ctx.lineWidth = seededRandom(i * 9.9) * 2 + 0.5;
                ctx.stroke();
            }

            return ctx.getImageData(0, 0, w, h);
        },
        [seededRandom],
    );

    const resetArtwork = useCallback(() => {
        // Restore the working canvas to the original base image
        const workingCanvas = workingCanvasRef.current;
        if (workingCanvas && baseImageDataRef.current) {
            const ctx = workingCanvas.getContext("2d");
            ctx.putImageData(baseImageDataRef.current, 0, 0);
        }
        lastPosRef.current = null;
    }, []);

    // Expose reset function to parent
    useEffect(() => {
        if (onReset) {
            onReset(resetArtwork);
        }
    }, [onReset, resetArtwork]);

    // Initialize canvas when container is ready
    useEffect(() => {
        if (isInitializedRef.current) return;

        const container = containerRef.current;
        const canvas = baseCanvasRef.current;
        const workingCanvas = workingCanvasRef.current;
        if (!container || !canvas || !workingCanvas) return;

        const initCanvas = () => {
            const rect = container.getBoundingClientRect();

            // Wait for the element to have dimensions
            if (rect.width === 0 || rect.height === 0) {
                requestAnimationFrame(initCanvas);
                return;
            }

            const w = Math.floor(rect.width);
            const h = Math.floor(rect.height);

            canvas.width = w;
            canvas.height = h;
            workingCanvas.width = w;
            workingCanvas.height = h;

            // Draw base artwork and store image data
            baseImageDataRef.current = drawBaseArtwork(canvas, w, h);

            // Copy base to working canvas
            const workingCtx = workingCanvas.getContext("2d");
            workingCtx.drawImage(canvas, 0, 0);

            isInitializedRef.current = true;
        };

        requestAnimationFrame(initCanvas);
    }, [drawBaseArtwork]);

    // Smear function that samples and blends actual pixels
    const smear = useCallback((fromX, fromY, toX, toY) => {
        const workingCanvas = workingCanvasRef.current;
        if (!workingCanvas) return;

        const ctx = workingCanvas.getContext("2d");
        const brushRadius = 15;
        const strength = 0.6;

        // Calculate direction and distance
        const dx = toX - fromX;
        const dy = toY - fromY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance === 0) return;

        // Number of steps based on distance
        const steps = Math.max(Math.ceil(distance / 2), 1);

        for (let step = 0; step < steps; step++) {
            const t = step / steps;
            const currentX = fromX + dx * t;
            const currentY = fromY + dy * t;

            // Sample a region from slightly behind the current position
            const sampleX = Math.round(currentX - dx * 0.3);
            const sampleY = Math.round(currentY - dy * 0.3);

            // Get the image data from the sample area
            const sampleSize = brushRadius * 2;
            const sx = Math.max(0, sampleX - brushRadius);
            const sy = Math.max(0, sampleY - brushRadius);
            const sw = Math.min(sampleSize, workingCanvas.width - sx);
            const sh = Math.min(sampleSize, workingCanvas.height - sy);

            if (sw <= 0 || sh <= 0) continue;

            try {
                const sampledData = ctx.getImageData(sx, sy, sw, sh);

                // Apply the sampled data at the current position with blending
                const destX = Math.round(currentX - brushRadius);
                const destY = Math.round(currentY - brushRadius);

                // Get destination data
                const destSx = Math.max(0, destX);
                const destSy = Math.max(0, destY);
                const destSw = Math.min(sw, workingCanvas.width - destSx);
                const destSh = Math.min(sh, workingCanvas.height - destSy);

                if (destSw <= 0 || destSh <= 0) continue;

                const destData = ctx.getImageData(
                    destSx,
                    destSy,
                    destSw,
                    destSh,
                );

                // Blend pixels with circular falloff
                for (let py = 0; py < destSh; py++) {
                    for (let px = 0; px < destSw; px++) {
                        // Calculate distance from brush center
                        const relX = px - brushRadius + (destSx - destX);
                        const relY = py - brushRadius + (destSy - destY);
                        const dist = Math.sqrt(relX * relX + relY * relY);

                        if (dist > brushRadius) continue;

                        // Circular falloff
                        const falloff = 1 - dist / brushRadius;
                        const blendStrength = strength * falloff * falloff;

                        const destIdx = (py * destSw + px) * 4;
                        const srcIdx = (py * sw + px) * 4;

                        if (
                            srcIdx + 3 < sampledData.data.length &&
                            destIdx + 3 < destData.data.length
                        ) {
                            // Blend each channel
                            destData.data[destIdx] = Math.round(
                                destData.data[destIdx] * (1 - blendStrength) +
                                    sampledData.data[srcIdx] * blendStrength,
                            );
                            destData.data[destIdx + 1] = Math.round(
                                destData.data[destIdx + 1] *
                                    (1 - blendStrength) +
                                    sampledData.data[srcIdx + 1] *
                                        blendStrength,
                            );
                            destData.data[destIdx + 2] = Math.round(
                                destData.data[destIdx + 2] *
                                    (1 - blendStrength) +
                                    sampledData.data[srcIdx + 2] *
                                        blendStrength,
                            );
                        }
                    }
                }

                ctx.putImageData(destData, destSx, destSy);
            } catch (e) {
                // Ignore out of bounds errors
            }
        }
    }, []);

    const handleMouseDown = (e) => {
        setIsDrawing(true);
        const rect = workingCanvasRef.current.getBoundingClientRect();
        const x =
            (e.clientX - rect.left) *
            (workingCanvasRef.current.width / rect.width);
        const y =
            (e.clientY - rect.top) *
            (workingCanvasRef.current.height / rect.height);
        lastPosRef.current = { x, y };
    };

    const handleMouseMove = (e) => {
        if (!isDrawing || !lastPosRef.current) return;

        const rect = workingCanvasRef.current.getBoundingClientRect();
        const x =
            (e.clientX - rect.left) *
            (workingCanvasRef.current.width / rect.width);
        const y =
            (e.clientY - rect.top) *
            (workingCanvasRef.current.height / rect.height);

        smear(lastPosRef.current.x, lastPosRef.current.y, x, y);
        lastPosRef.current = { x, y };
    };

    const handleMouseUp = () => {
        setIsDrawing(false);
        lastPosRef.current = null;
    };

    return (
        <div className="interactive-artwork charcoal-artwork">
            <div className="charcoal-canvas-container" ref={containerRef}>
                <canvas
                    ref={baseCanvasRef}
                    className="base-canvas"
                    style={{ display: "none" }}
                />
                <canvas
                    ref={workingCanvasRef}
                    className="working-canvas"
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    style={{ cursor: "crosshair" }}
                />
            </div>
            <p className="interaction-instruction">
                Click and drag to smear the charcoal
            </p>
        </div>
    );
}

export default CharcoalArtwork;
