// Add another entry to sections for each new topic. A figure is optional.
export default {
  id: "mean-curvature-flow",
  title: "Mean Curvature Flow",
  sections: [
    {
      question: "Why does a shrinking sphere speed up?",
      introduction: "Under mean curvature flow, the normal velocity of a surface is its mean curvature vector. A sphere of radius R in three dimensions moves inward at speed 2/R. As the sphere shrinks, it speeds up. Other surfaces can move without changing shape. I study translating solitons, which move by translation at a constant velocity.",
      figure: {
        src: "shrinking-sphere.webp",
        alt: "Three successive views of a round sphere shrinking under mean curvature flow."
      },
      links: [
        {
          title: "What is mean curvature flow?",
          url: "https://yuanshyong.github.io/interactive-mathematics-mcf/",
          label: "Interactive introduction"
        },
        {
          title: "How can a translating surface appear to rotate?",
          url: "https://yuanshyong.github.io/halldorsson-helicoidal-translator/",
          label: "Halldórsson’s helicoidal translator · Interactive model"
        }
      ]
    }
  ]
};
