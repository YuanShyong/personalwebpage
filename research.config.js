// =========================================================================
// RESEARCH CONFIGURATION FILE (research.config.js)
// Edit this file directly to update research interests, publications, preprints,
// math topics, and collaborators!
// =========================================================================

const researchConfig = {
  researchStatement: `I work in differential geometry and geometric analysis, mainly on minimal submanifolds and mean curvature flow. A recurring question in my research is what happens to solutions of geometric PDEs once we step outside the classical setting of minimal hypersurfaces in Euclidean space. In higher codimension, the minimal surface equation becomes a coupled elliptic system, and properties we take for granted in codimension one (uniqueness for the Dirichlet problem, automatic stability of graphs, and interior regularity) can all fail. On this side, I have studied geometric bounds on the singular values of a map that restore uniqueness for minimal graphs, as well as perturbative constructions of non-conical minimal submanifolds near an isolated singularity. Lately I have also been looking at minimal submanifolds in exterior domains with a free boundary, where sharp trace inequalities lead to Bernstein-type rigidity results.

The other half of my work concerns mean curvature flow, especially translating solitons: hypersurfaces that move by pure translation at constant velocity and arise as blow-up models for Type II singularities. Because translators can also be viewed as minimal hypersurfaces in a conformally weighted metric, many questions from minimal surface theory have natural counterparts here, though often with very different answers. My work in this direction examines when global geometry forces a translator to be simple, including flatness of entire graphical translators moving off the graphing axis, the asymptotic behavior and classification of translators that are periodic along their direction of motion, and stability and rigidity questions for λ-translating hypersurfaces.`,

  // Research Themes & Categories
  researchCategories: [
    {
      id: "minimal-submanifolds",
      title: "Minimal Submanifolds",
      icon: "fa-solid fa-shapes",
      description: "Higher-codimension phenomena, isolated singularities, and free-boundary problems.",
      items: [
        "Dirichlet uniqueness in general codimension: finding singular-value conditions under which the area functional stays convex enough to rule out distinct minimal graphs sharing the same boundary.",
        "Isolated singularities beyond cones: perturbing truncated minimal cones in higher codimension to construct minimal submanifolds with a genuine non-conical isolated singular point.",
        "Exterior free-boundary problems: proving sharp trace inequalities in arbitrary codimension and Bernstein-type rigidity for stable minimal hypersurfaces outside a barrier."
      ]
    },
    {
      id: "geometric-flow",
      title: "Mean Curvature Flow",
      icon: "fa-solid fa-water",
      description: "Translating solitons, asymptotic geometry, and weighted mean curvature.",
      items: [
        "Non-vertical graphical translators: showing that an entire graphical translator moving off the graphing axis must be a flat plane under mean convexity, low-entropy, or gradient-growth conditions.",
        "Periodic translating solitons: proving flatness under quadratic area growth for translators periodic along their motion, and classifying cylindrical ends with bounded Hessian into planes and helicoids.",
        "λ-translating hypersurfaces: studying stability and rigidity for surfaces of constant weighted mean curvature H − ⟨T, ν⟩ = λ, extending translator theory away from λ = 0."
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
