// Add another entry to sections for each new topic. A figure is optional.
export default {
  id: "minimal-submanifolds",
  title: "Minimal Submanifolds",
  sections: [
    {
      question: "Can a curved surface have zero mean curvature?",
      introduction: "Dip two circular rings in soapy water and pull them gently apart. The film between them can form a catenoid. At each point, the two principal curvatures are equal in magnitude and opposite in sign. They cancel, so the mean curvature is zero. In higher dimensions, we call a submanifold minimal when its mean curvature vector vanishes.",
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
