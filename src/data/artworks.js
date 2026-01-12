// Artwork data - add your artworks here
const artworks = [
    {
        id: "charcoal-portrait",
        title: "Silent Reflection",
        medium: "Charcoal",
        year: "2023",
        description:
            "A contemplative portrait study exploring the interplay of light and shadow. Created using compressed charcoal and charcoal pencils on textured paper. Click and drag across the artwork to interact with the piece.",
        interactionType: "smear",
        // Placeholder - in production, this would be an actual image path
        imagePlaceholder: "Charcoal Portrait",
    },
    {
        id: "oil-landscape",
        title: "Morning Tide",
        medium: "Oil Painting",
        year: "2022",
        description:
            "An impressionistic seascape capturing the ethereal quality of early morning light on water. Painted en plein air over three sessions. Hover over the painting to see it come alive.",
        interactionType: "blur",
        imagePlaceholder: "Oil Landscape",
    },
    {
        id: "digital-layers",
        title: "Urban Fragments",
        medium: "Digital",
        year: "2024",
        description:
            "A layered digital composition exploring urban architecture and human presence. Created in Procreate with 12 distinct layers. Hover to reveal the dimensional depth of the piece.",
        interactionType: "layers3d",
        // For the 3D effect, we define multiple layers
        layers: [
            { name: "background", color: "#2a3a4a", zIndex: 0 },
            { name: "buildings", color: "#4a5a6a", zIndex: 1 },
            { name: "midground", color: "#6a7a8a", zIndex: 2 },
            { name: "foreground", color: "#8a9aaa", zIndex: 3 },
            { name: "figures", color: "#aabbcc", zIndex: 4 },
        ],
        imagePlaceholder: "Digital Composition",
    },
];

export default artworks;
