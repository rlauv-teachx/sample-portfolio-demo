import { Link } from "react-router-dom";

function ArtworkPanel({ id, title, medium }) {
    // Map artwork IDs to their image paths
    const getImagePath = () => {
        return `/artworks/${id}.png`;
    };

    return (
        <Link
            to={`/artworks/${id}`}
            className="artwork-panel"
            data-medium={medium}
        >
            <div className="image-placeholder">
                <img 
                    src={getImagePath()} 
                    alt={title} 
                    className="artwork-thumbnail"
                />
            </div>
            <div className="artwork-info">
                <h3>{title}</h3>
                <div className="artwork-meta">
                    <span className="medium">{medium}</span>
                </div>
            </div>
        </Link>
    );
}

export default ArtworkPanel;
