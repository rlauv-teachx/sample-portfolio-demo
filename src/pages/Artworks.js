import ArtworkPanel from "../components/ArtworkPanel";
import artworks from "../data/artworks";

function Artworks() {
    return (
        <main className="artworks-page">
            <header>
                <h1>My Artworks</h1>
                <p>Click on any artwork to view and interact with the piece</p>
            </header>

            <section className="artworks-grid">
                {artworks.map((artwork) => (
                    <ArtworkPanel
                        key={artwork.id}
                        id={artwork.id}
                        title={artwork.title}
                        medium={artwork.medium}
                        interactionType={artwork.interactionType}
                    />
                ))}
            </section>
        </main>
    );
}

export default Artworks;
