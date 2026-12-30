// Add another entry to sections for each new topic. A figure is optional.
export default {
  id: "minimal-submanifolds",
  title: "Minimal Submanifolds",
  sections: [
    {
      question: "What happens when a surface tries to minimize its area?",
      introduction: `Dip two parallel wire rings into soapy water and pull them gently apart. Surface tension pulls the soap film as tight as it can go, forming a curved waist called a catenoid. Even though the film bends inward toward its neck and flares outward toward the rings, those two curvatures cancel at every point. Mathematicians call any surface whose mean curvature vanishes a minimal surface, the classical answer to Plateau’s problem of spanning a fixed boundary with the least possible area.

In ordinary three-dimensional space, minimal surfaces that sit as graphs over a flat region are remarkably tame: once you fix the boundary wire, there is only one minimal graph spanning it. When we move to higher dimensions with several extra ambient directions (higher codimension), that tidy picture breaks down. A single boundary can support more than one minimal graph, and sharp cone-like singularities show up much more easily. My papers below ask when a boundary still determines a unique minimal graph in higher dimensions, and what a minimal submanifold can look like close to an isolated singular point when it is not simply a cone.`,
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
