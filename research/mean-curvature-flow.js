// Add another entry to sections for each new topic. A figure is optional.
export default {
  id: "mean-curvature-flow",
  title: "Mean Curvature Flow",
  sections: [
    {
      question: "How does a surface change when curvature drives its motion?",
      introduction: `Imagine letting a surface relax so that every point drifts inward at a speed equal to its mean curvature. Under this process, called mean curvature flow, sharp bumps iron themselves out quickly while a round sphere shrinks steadily, picking up speed as its radius gets smaller until it disappears in finite time. Much like the heat equation smooths out temperature, mean curvature flow smooths out geometry and decreases area as fast as possible.

Most surfaces change shape in complicated ways as they evolve, but certain special surfaces, known as solitons or self-similar solutions, keep their shape intact throughout the flow, moving only by scaling, translation, or rotation. The shrinking sphere above is the simplest example; others glide forward at a constant speed, expand outward from cones, or sweep out a steady rotation. Because zooming in on a developing pinch or collapse typically reveals one of these self-similar profiles, classifying solitons and understanding when they are rigid is key to understanding how singularities form.`,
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
