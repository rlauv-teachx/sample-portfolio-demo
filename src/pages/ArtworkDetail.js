import { useParams, Link } from "react-router-dom";
import { useState, useCallback } from "react";
import artworks from "../data/artworks";
import CharcoalArtwork from "../components/artworks/CharcoalArtwork";
import OilPaintingArtwork from "../components/artworks/OilPaintingArtwork";
import LayeredDigitalArtwork from "../components/artworks/LayeredDigitalArtwork";

function ArtworkDetail() {
    const { id } = useParams();
    const artwork = artworks.find((a) => a.id === id);
    const [resetFn, setResetFn] = useState(null);

    const handleResetRef = useCallback((fn) => {
        setResetFn(() => fn);
    }, []);

    const handleReset = () => {
        if (resetFn) {
            resetFn();
        }
    };

    const renderInteractiveArtwork = () => {
        switch (artwork.interactionType) {
            case "smear":
                return <CharcoalArtwork onReset={handleResetRef} />;
            case "blur":
                return <OilPaintingArtwork onReset={handleResetRef} />;
            case "layers3d":
                return (
                    <LayeredDigitalArtwork
                        layers={artwork.layers}
                        onReset={handleResetRef}
                    />
                );
            default:
                return (
                    <div className="image-container">
                        [Artwork Image Placeholder]
                    </div>
                );
        }
    };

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

    return (
        <main className="artwork-detail-page">
            <div className="artwork-header">
                <Link to="/artworks" className="back-link">
                    &larr; Back to Artworks
                </Link>
                <button className="reset-button" onClick={handleReset}>
                    Reset Artwork
                </button>
            </div>

            <article
                className="artwork-detail"
                data-medium={artwork.medium.toLowerCase()}
            >
                {renderInteractiveArtwork()}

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
