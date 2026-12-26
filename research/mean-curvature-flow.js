// Add another entry to sections for each new topic. A figure is optional.
export default {
  id: "mean-curvature-flow",
  title: "Mean Curvature Flow",
  sections: [
    {
      question: "What is a geometric flow?",
      introduction: "A geometric flow is a rule for how a shape changes over time. In many geometric flows, curvature determines the speed of motion. Under mean curvature flow, the signed normal speed of a surface equals its mean curvature H (V = H).",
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
