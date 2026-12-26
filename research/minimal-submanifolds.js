// Add another entry to sections for each new topic. A figure is optional.
export default {
  id: "minimal-submanifolds",
  title: "Minimal Submanifolds",
  sections: [
    {
      question: "Which surface has the least area for a given boundary?",
      introduction: "This is Plateau’s problem. A smooth surface that minimizes area with its boundary held fixed must have zero mean curvature in its interior. You can see an example by dipping two closely spaced, parallel wire rings into soapy water. The film between them can form a catenoid.",
      figure: {
        src: "catenoid.webp",
        alt: "A catenoid spanning two circular rings, with a narrow waist halfway between them."
      },
      links: [
        {
          title: "When do boundary values determine a unique minimal graph?",
          url: "uniqueness JGA 2019.pdf",
          label: "Paper · 2019 · PDF"
        },
        {
          title: "Can a minimal submanifold have an isolated singularity without being a cone?",
          url: "Higher Codimension Minimal Submanifold with Isolated Singularity JGA 2022.pdf",
          label: "Paper · 2022 · PDF"
        }
      ]
    }
  ]
};
