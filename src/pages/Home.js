import Card from "../components/Card";

function Home() {
    return (
        <main className="home-page">
            <header className="hero">
                <h1>Robert Bean</h1>
                <p>Visual Artist | Mixed Media Creator | Gallery Exhibitor</p>
            </header>

            <section className="about-me">
                <h2>About Me</h2>

                <div className="cards-container">
                    <Card title="Educational Background">
                        <p>
                            Associate of Arts in Studio Art from Riverside
                            Community College (2018). Coursework focused on
                            painting, sculpture, and digital media with an
                            emphasis on contemporary art practices. Completed
                            additional workshops in printmaking and mixed media
                            techniques at the Pacific Arts Center.
                        </p>
                    </Card>

                    <Card title="Professional Experience">
                        <p>
                            Featured artist at the Downtown Arts District Annual
                            Showcase (2021, 2022, 2023). Solo exhibition "Layers
                            of Perception" at Monarch Gallery, Portland (2022).
                            Group exhibitions include the Virtual Visions Online
                            Art Fair, ArtSpace Collective's "Emerging Voices"
                            series, and the Regional Artists Biennial. Work has
                            been featured in online galleries including Saatchi
                            Art and Artfinder. Commissioned pieces for private
                            collectors and local businesses.
                        </p>
                    </Card>

                    <Card title="Fun Facts">
                        <ul>
                            <li>
                                Starts every morning with a quick sketch while
                                drinking coffee
                            </li>
                            <li>
                                Has a collection of over 200 vintage
                                paintbrushes
                            </li>
                            <li>
                                Once created a mural that spanned three city
                                blocks
                            </li>
                            <li>Favorite color to work with: cadmium orange</li>
                            <li>Avid Wordle player with a 150+ day streak</li>
                        </ul>
                    </Card>

                    <Card title="Skills">
                        <ul>
                            <li>Oil & Acrylic Painting</li>
                            <li>Mixed Media & Collage</li>
                            <li>Digital Illustration</li>
                            <li>Sculpture & Installation</li>
                            <li>Printmaking</li>
                            <li>Art Curation & Exhibition Design</li>
                        </ul>
                    </Card>
                </div>
            </section>
        </main>
    );
}

export default Home;
