import { useParams, Link } from "react-router-dom";
import artworks from "../data/artworks";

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
                <div className="image-container">
                    <img 
                        src={`/artworks/${artwork.id}.png`} 
                        alt={artwork.title}
                        className="artwork-image"
                    />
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
