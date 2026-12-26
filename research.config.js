// =========================================================================
// RESEARCH CONFIGURATION FILE (research.config.js)
// Edit this file directly to update research interests, publications, preprints,
// math topics, and collaborators!
// =========================================================================

const researchConfig = {
  researchStatement: "My research focuses on minimal submanifolds and mean curvature flow. In higher codimension, I study uniqueness for minimal graphs and construct minimal submanifolds with isolated singularities. My work on exterior free boundary minimal submanifolds concerns rigidity and sharp trace inequalities. In mean curvature flow, I study graphical and periodic translating solitons. I also investigate stability and rigidity for λ-translating hypersurfaces, a generalization of translators.",

  // Research Themes & Categories
  researchCategories: [
    {
      id: "minimal-submanifolds",
      title: "Minimal Submanifolds",
      icon: "fa-solid fa-shapes",
      description: "I study the existence, uniqueness, and rigidity of minimal submanifolds, with particular attention to higher codimension and free-boundary problems.",
      items: [
        "Uniqueness for the Dirichlet problem for the minimal surface system under conditions on the singular values of the differential.",
        "Existence of nonconical minimal submanifolds with isolated singularities in higher codimension.",
        "Bernstein-type rigidity for stable exterior free boundary minimal hypersurfaces and sharp trace inequalities for exterior free boundary minimal submanifolds."
      ]
    },
    {
      id: "geometric-flow",
      title: "Mean Curvature Flow",
      icon: "fa-solid fa-water",
      description: "I study translating solitons of mean curvature flow and related hypersurfaces, focusing on rigidity, asymptotic geometry, and stability.",
      items: [
        "Rigidity of graphical translators whose translation direction is not parallel to the graphing direction.",
        "Asymptotic geometry and rigidity of periodic translating solitons.",
        "Stability and rigidity of λ-translating hypersurfaces."
      ]
    }
  ],

  // Key Formula Highlights
  keyMathTopics: [
    {
      title: "Mean Curvature Flow Translators",
      formulaLaTeX: "H = \\langle T, \\nu \\rangle",
      description: "A hypersurface translating with constant velocity T has scalar mean curvature equal to the normal component of T."
    },
    {
      title: "λ-Translating Hypersurfaces",
      formulaLaTeX: "H - \\langle T, \\nu \\rangle = \\lambda",
      description: "The weighted mean curvature is constant. Setting λ = 0 recovers the translator equation."
    },
    {
      title: "Minimal Surface System",
      formulaLaTeX: "\\sum_{i,j=1}^{n}\\partial_i\\!\\left(\\sqrt{\\det g}\\,g^{ij}\\partial_j u^\\alpha\\right)=0,\\quad \\alpha=1,\\ldots,m",
      description: "For the graph of a map u from a domain in Euclidean n-space to Euclidean m-space, g is the induced metric and g^{ij} are the entries of its inverse."
    }
  ],

  // Publications List
  publications: [
    {
      id: "pub-2023-rigidity",
      title: "Rigidity results for mean curvature flow graphical translators moving in non-graphical direction",
      authors: "with John Man Shun Ma and Juncheol Pyo",
      journal: "Proceedings of the American Mathematical Society 151, no. 12, 5391–5402",
      year: "2023",
      status: "published",
      pdf: "rigidity non vertical graphical translator PAMS 2023.pdf",
      doi: "10.1090/proc/16546",
      arxiv: "2210.03707",
      abstract: "We show that an entire graphical translating surface in three-dimensional Euclidean space is a plane if the translation direction is not parallel to the graphing direction and the surface is mean convex or has entropy less than two. In higher dimensions, we prove flatness under a growth condition on the gradient.",
      tags: ["Mean Curvature Flow", "Translating Solitons", "Rigidity"],
      bibtex: `@article{Ooi2023Rigidity,
  title={Rigidity results for mean curvature flow graphical translators moving in non-graphical direction},
  author={Ma, John Man Shun and Ooi, Yuan Shyong and Pyo, Juncheol},
  journal={Proceedings of the American Mathematical Society},
  volume={151},
  number={12},
  pages={5391--5402},
  doi={10.1090/proc/16546},
  archivePrefix={arXiv},
  eprint={2210.03707},
  year={2023}
}`
    },
    {
      id: "pub-2022-singularity",
      title: "Higher Codimension Minimal Submanifold with Isolated Singularity",
      authors: "Yuan Shyong Ooi",
      journal: "The Journal of Geometric Analysis 32, no. 5, Article 164, 30 pp.",
      year: "2022",
      status: "published",
      pdf: "Higher Codimension Minimal Submanifold with Isolated Singularity JGA 2022.pdf",
      doi: "10.1007/s12220-022-00904-4",
      arxiv: "",
      abstract: "I construct nonconical minimal submanifolds with an isolated singularity in higher codimension by solving for a normal graph over a truncated minimal cone.",
      tags: ["Minimal Submanifolds", "Isolated Singularity", "High Codimension"],
      bibtex: `@article{Ooi2022Isolated,
  title={Higher Codimension Minimal Submanifold with Isolated Singularity},
  author={Ooi, Yuan Shyong},
  journal={The Journal of Geometric Analysis},
  volume={32},
  number={5},
  pages={164},
  doi={10.1007/s12220-022-00904-4},
  year={2022},
  publisher={Springer}
}`
    },
    {
      id: "pub-2019-uniqueness",
      title: "Uniqueness of Minimal Graph in General Codimension",
      authors: "with Yng-Ing Lee and Mao-Pei Tsui",
      journal: "The Journal of Geometric Analysis 29, 121–133",
      year: "2019",
      status: "published",
      pdf: "uniqueness JGA 2019.pdf",
      doi: "10.1007/s12220-018-9982-9",
      arxiv: "",
      abstract: "We prove uniqueness for the Dirichlet problem for the minimal surface system in arbitrary codimension within classes defined by constraints on the singular values of the differential. The proof uses majorization to compare two solutions with the same boundary data.",
      tags: ["Minimal Graphs", "General Codimension", "Uniqueness"],
      bibtex: `@article{LeeOoiTsui2019,
  title={Uniqueness of Minimal Graph in General Codimension},
  author={Lee, Yng-Ing and Ooi, Yuan Shyong and Tsui, Mao-Pei},
  journal={The Journal of Geometric Analysis},
  volume={29},
  pages={121--133},
  doi={10.1007/s12220-018-9982-9},
  year={2019}
}`
    },
    {
      id: "pub-submitted-trace",
      title: "Sharp trace inequalities and geometry of exterior free boundary minimal submanifolds",
      authors: "with Keomkyo Seo",
      journal: "Submitted",
      year: "2026",
      status: "submitted",
      tags: ["Minimal Submanifolds", "Free Boundary", "Trace Inequalities"],
      bibtex: `@unpublished{OoiSeo2026,
  title={Sharp trace inequalities and geometry of exterior free boundary minimal submanifolds},
  author={Ooi, Yuan Shyong and Seo, Keomkyo},
  note={Submitted},
  year={2026}
}`
    },
    {
      id: "pub-preprint-periodic",
      title: "Asymptotic Geometry and Rigidity of Periodic Translating Solitons",
      authors: "with Jui-En Chang",
      journal: "Submitted / Preprint",
      year: "2026",
      status: "submitted",
      pdf: "",
      doi: "",
      arxiv: "2612.10807",
      abstract: "We study translators that are periodic in the direction of translation. We prove that a complete, properly immersed translator with this periodicity and at most quadratic area growth must be a vertical plane. Under a uniform Hessian bound, we classify properly immersed cylindrical ends as planar or helicoidal.",
      tags: ["Translating Solitons", "Periodic", "Rigidity"],
      bibtex: `@article{OoiChang2026,
  title={Asymptotic Geometry and Rigidity of Periodic Translating Solitons},
  author={Ooi, Yuan Shyong and Chang, Jui-En},
  journal={Preprint},
  archivePrefix={arXiv},
  eprint={2612.10807},
  year={2026}
}`
    },
    {
      id: "pub-preprint-lambda",
      title: "Stability Properties and Rigidity Results of λ-Translating Hypersurfaces",
      authors: "with Jihyeon Lee",
      journal: "Submitted / Preprint",
      year: "2025",
      status: "submitted",
      pdf: "",
      doi: "",
      arxiv: "",
      abstract: "We study hypersurfaces of constant weighted mean curvature that generalize translating solitons. We define stability for λ-translators and establish rigidity results for stable or graphical λ-translators.",
      tags: ["λ-Translators", "Stability", "Weighted Manifolds"],
      bibtex: `@article{LeeOoi2025Lambda,
  title={Stability Properties and Rigidity Results of $\\lambda$-Translating Hypersurfaces},
  author={Lee, Jihyeon and Ooi, Yuan Shyong},
  journal={Preprint},
  year={2025}
}`
    }
  ],

  // Collaborators
  collaborators: [
    { name: "Keomkyo Seo", institution: "Sookmyung Women's University", url: "https://sites.google.com/site/keomkyo/" },
    { name: "Jui-En Chang", institution: "National Chung Cheng University", url: "https://math.ccu.edu.tw/p/405-1069-18682,c2025.php?Lang=en" },
    { name: "Yng-Ing Lee (李瑩英)", institution: "National Taiwan University", url: "https://www.math.ntu.edu.tw/entity_people/entity_people/21459" },
    { name: "Juncheol Pyo", institution: "Pusan National University", url: "https://scholar.google.com/citations?user=RrX0fsEAAAAJ&hl=ko" },
    { name: "John Man Shun Ma（馬文信）", institution: "The University of Hong Kong", url: "https://sites.google.com/view/john-man-shun-ma/home" },
    { name: "Jihyeon Lee", institution: "Korea Institute for Advanced Study", url: "https://sites.google.com/view/jihyeonlee/home" },
    { name: "Mao-Pei Tsui (崔茂培)", institution: "National Taiwan University", url: "https://www.math.ntu.edu.tw/entity_people/entity_people/21506" }
  ]
};

export default researchConfig;

if (typeof module !== 'undefined') {
  module.exports = researchConfig;
}
