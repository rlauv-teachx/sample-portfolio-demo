import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import artworks from "../data/artworks";

// Panel width constant for calculations
const PANEL_WIDTH = 320;
const HALF_WIDTH = PANEL_WIDTH / 2; // 160px - distance from center to edge

/**
 * Folding Panel Physics:
 *
 * Layout (initial state, all angles = 0):
 * - Three panels side by side, each 320px wide
 * - Panels touch at edges: left's right edge touches middle's left edge, etc.
 *
 * State:
 * - middleAngle: rotation of middle panel around its center
 * - leftAngle: rotation of left panel around its RIGHT edge (the connection point)
 * - rightAngle: rotation of right panel around its LEFT edge (the connection point)
 *
 * Connection constraints:
 * - Left panel's right edge must always be at middle panel's left edge
 * - Right panel's left edge must always be at middle panel's right edge
 *
 * When middle panel rotates by θ_m around its center:
 * - Its left edge moves from (-160, 0, 0) to (-160*cos(θ_m), 0, -160*sin(θ_m))
 * - Its right edge moves from (160, 0, 0) to (160*cos(θ_m), 0, 160*sin(θ_m))
 * - Left and right panels must translate to keep their edges at these positions
 *
 * Drag behavior:
 * - Dragging left panel: only changes leftAngle (right panel unaffected)
 * - Dragging middle panel: only changes middleAngle (left/right panels reposition to stay connected)
 * - Dragging right panel: only changes rightAngle (left panel unaffected)
 */

function Artworks() {
    const [curtainProgress, setCurtainProgress] = useState(0);
    const [curtainComplete, setCurtainComplete] = useState(false);
    const containerRef = useRef(null);

    // Three independent angles for the folding panel system
    const [middleAngle, setMiddleAngle] = useState(0); // Middle panel rotation around its center
    const [leftAngle, setLeftAngle] = useState(0); // Left panel rotation around its right edge
    const [rightAngle, setRightAngle] = useState(0); // Right panel rotation around its left edge

    const [dragging, setDragging] = useState(null);
    const dragStartRef = useRef({
        x: 0,
        middleAngle: 0,
        leftAngle: 0,
        rightAngle: 0,
    });

    // Lock body scroll during curtain animation
    useEffect(() => {
        if (!curtainComplete) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [curtainComplete]);

    // Handle wheel event for curtain animation (instead of scroll)
    useEffect(() => {
        if (curtainComplete) return;

        const handleWheel = (e) => {
            e.preventDefault();

            setCurtainProgress((prev) => {
                const delta = e.deltaY * 0.002; // Slower scroll speed
                const newProgress = Math.max(0, Math.min(1, prev + delta));

                if (newProgress >= 1) {
                    setCurtainComplete(true);
                }

                return newProgress;
            });
        };

        window.addEventListener("wheel", handleWheel, { passive: false });
        return () => window.removeEventListener("wheel", handleWheel);
    }, [curtainComplete]);

    // Handle panel dragging - each panel only affects its own angle
    const handlePanelMouseDown = useCallback(
        (e, index) => {
            e.preventDefault();
            e.stopPropagation();
            setDragging(index);
            dragStartRef.current = {
                x: e.clientX,
                middleAngle,
                leftAngle,
                rightAngle,
            };
        },
        [middleAngle, leftAngle, rightAngle],
    );

    const handleMouseMove = useCallback(
        (e) => {
            if (dragging === null) return;

            const deltaX = e.clientX - dragStartRef.current.x;
            const sensitivity = 0.25;

            if (dragging === 0) {
                // Dragging LEFT panel - only affects leftAngle
                // Positive deltaX (drag right) = negative rotation (left edge goes back)
                // Negative deltaX (drag left) = positive rotation (left edge comes forward)
                const newAngle = Math.max(
                    -70,
                    Math.min(
                        70,
                        dragStartRef.current.leftAngle - deltaX * sensitivity,
                    ),
                );
                setLeftAngle(newAngle);
            } else if (dragging === 1) {
                // Dragging MIDDLE panel - only affects middleAngle
                // Left and right panels will reposition automatically via calculatePanelStyles
                const newAngle = Math.max(
                    -45,
                    Math.min(
                        45,
                        dragStartRef.current.middleAngle + deltaX * sensitivity,
                    ),
                );
                setMiddleAngle(newAngle);
            } else if (dragging === 2) {
                // Dragging RIGHT panel - only affects rightAngle
                // Positive deltaX (drag right) = positive rotation (right edge comes forward)
                // Negative deltaX (drag left) = negative rotation (right edge goes back)
                const newAngle = Math.max(
                    -70,
                    Math.min(
                        70,
                        dragStartRef.current.rightAngle + deltaX * sensitivity,
                    ),
                );
                setRightAngle(newAngle);
            }
        },
        [dragging],
    );

    const handleMouseUp = useCallback(() => {
        setDragging(null);
    }, []);

    useEffect(() => {
        if (dragging !== null) {
            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("mouseup", handleMouseUp);
            return () => {
                window.removeEventListener("mousemove", handleMouseMove);
                window.removeEventListener("mouseup", handleMouseUp);
            };
        }
    }, [dragging, handleMouseMove, handleMouseUp]);

    /**
     * Calculate CSS transforms for each panel to maintain edge connections.
     *
     * Coordinate system:
     * - X: positive = right
     * - Z: positive = towards viewer
     * - rotateY(positive): rotates right edge towards viewer
     */
    const calculatePanelStyles = () => {
        const θ_m = (middleAngle * Math.PI) / 180;

        // When middle panel rotates around its center:
        // - Left edge (initially at x = -HALF_WIDTH) moves to:
        //   x' = -HALF_WIDTH * cos(θ_m)
        //   z' = -HALF_WIDTH * sin(θ_m)  (negative because left edge goes back for positive rotation)
        // - Right edge (initially at x = HALF_WIDTH) moves to:
        //   x' = HALF_WIDTH * cos(θ_m)
        //   z' = HALF_WIDTH * sin(θ_m)   (positive because right edge comes forward)

        // Left panel translation to keep its right edge at middle's left edge:
        // In default flexbox layout, left panel's right edge is already at x = -HALF_WIDTH
        // After middle rotates, middle's left edge moves by:
        //   dx = -HALF_WIDTH * cos(θ_m) - (-HALF_WIDTH) = HALF_WIDTH * (1 - cos(θ_m))
        //   dz = -HALF_WIDTH * sin(θ_m)
        const leftTranslateX = HALF_WIDTH * (1 - Math.cos(θ_m));
        const leftTranslateZ = -HALF_WIDTH * Math.sin(θ_m);

        // Right panel translation to keep its left edge at middle's right edge:
        // In default flexbox layout, right panel's left edge is already at x = HALF_WIDTH
        // After middle rotates, middle's right edge moves by:
        //   dx = HALF_WIDTH * cos(θ_m) - HALF_WIDTH = -HALF_WIDTH * (1 - cos(θ_m))
        //   dz = HALF_WIDTH * sin(θ_m)
        const rightTranslateX = -HALF_WIDTH * (1 - Math.cos(θ_m));
        const rightTranslateZ = HALF_WIDTH * Math.sin(θ_m);

        return {
            left: {
                // Translate to connection point, then rotate around right edge
                transform: `translateX(${leftTranslateX}px) translateZ(${leftTranslateZ}px) rotateY(${leftAngle}deg)`,
                transformOrigin: "right center",
            },
            middle: {
                // Simply rotate around center
                transform: `rotateY(${middleAngle}deg)`,
                transformOrigin: "center center",
            },
            right: {
                // Translate to connection point, then rotate around left edge
                transform: `translateX(${rightTranslateX}px) translateZ(${rightTranslateZ}px) rotateY(${rightAngle}deg)`,
                transformOrigin: "left center",
            },
        };
    };

    const panelStyles = calculatePanelStyles();
    const styleKeys = ["left", "middle", "right"];

    return (
        <main
            className={`artworks-page ${curtainComplete ? "curtain-done" : ""}`}
            ref={containerRef}
        >
            {/* Curtain Overlay */}
            {!curtainComplete && (
                <div className="curtain-container">
                    <div
                        className="curtain curtain-left"
                        style={{
                            transform: `translateX(${-curtainProgress * 100}%)`,
                        }}
                    >
                        <div className="curtain-fabric">
                            {[...Array(12)].map((_, i) => (
                                <div key={i} className="curtain-fold" />
                            ))}
                        </div>
                        <div className="curtain-drape" />
                    </div>
                    <div
                        className="curtain curtain-right"
                        style={{
                            transform: `translateX(${curtainProgress * 100}%)`,
                        }}
                    >
                        <div className="curtain-fabric">
                            {[...Array(12)].map((_, i) => (
                                <div key={i} className="curtain-fold" />
                            ))}
                        </div>
                        <div className="curtain-drape" />
                    </div>
                    <div className="curtain-valance" />

                    {/* Scroll hint */}
                    <div
                        className="scroll-hint"
                        style={{ opacity: 1 - curtainProgress }}
                    >
                        <div className="scroll-arrow">↓</div>
                        <span>Scroll to reveal artworks</span>
                    </div>
                </div>
            )}

            <header className="artworks-header">
                <h1>My Artworks</h1>
                <p>
                    Click on any artwork to view details • Drag panels to fold
                </p>
            </header>

            {/* Folding Panel Gallery - True connected accordion */}
            <section className="folding-panels-container">
                <div className="folding-panels">
                    {artworks.map((artwork, index) => {
                        const isActive = dragging === index;
                        const styleKey = styleKeys[index];
                        const style = panelStyles[styleKey];

                        return (
                            <div
                                key={artwork.id}
                                className={`folding-panel panel-${index} ${isActive ? "active" : ""}`}
                                style={{
                                    ...style,
                                    zIndex: isActive ? 10 : index === 1 ? 5 : 3,
                                    transition:
                                        dragging === null
                                            ? "transform 0.3s ease-out"
                                            : "none",
                                }}
                                onMouseDown={(e) =>
                                    handlePanelMouseDown(e, index)
                                }
                            >
                                <div className="panel-texture" />
                                <div className="panel-frame">
                                    <Link
                                        to={`/artworks/${artwork.id}`}
                                        className="framed-artwork"
                                        onClick={(e) => {
                                            if (dragging !== null) {
                                                e.preventDefault();
                                            }
                                        }}
                                    >
                                        <div className="frame-border">
                                            <div className="frame-mat">
                                                <img
                                                    src={`/artworks/${artwork.id}.png`}
                                                    alt={artwork.title}
                                                    className="artwork-image"
                                                    draggable={false}
                                                />
                                            </div>
                                        </div>
                                        <div className="artwork-label">
                                            <h3>{artwork.title}</h3>
                                            <span className="medium-tag">
                                                {artwork.medium}
                                            </span>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}

export default Artworks;
