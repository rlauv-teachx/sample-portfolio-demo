// Artwork data - add your artworks here
const artworks = [
    {
        id: "charcoal-portrait",
        title: "Silent Reflection",
        medium: "Charcoal",
        year: "2023",
        description:
            "A contemplative portrait study exploring the interplay of light and shadow. Created using compressed charcoal and charcoal pencils on textured paper.",
        imagePlaceholder: "Charcoal Portrait",
    },
    {
        id: "oil-landscape",
        title: "Morning Tide",
        medium: "Oil Painting",
        year: "2022",
        description:
            "An impressionistic seascape capturing the ethereal quality of early morning light on water. Painted en plein air over three sessions.",
        imagePlaceholder: "Oil Landscape",
    },
    {
        id: "digital-layers",
        title: "Urban Fragments",
        medium: "Digital",
        year: "2024",
        description:
            "A layered digital composition exploring urban architecture and human presence. Created in Procreate with 5 distinct layers.",
        imagePlaceholder: "Digital Composition",
        layers: [
            { id: "layer1-sky", name: "Sky", depth: 0 },
            { id: "layer2-distant", name: "Distant Buildings", depth: 1 },
            { id: "layer3-mid", name: "Mid Ground", depth: 2 },
            { id: "layer4-street", name: "Street Level", depth: 3 },
            { id: "layer5-figures", name: "Figures", depth: 4 },
        ],
    },
];

export default artworks;
