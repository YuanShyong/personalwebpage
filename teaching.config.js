// =========================================================================
// TEACHING CONFIGURATION FILE (teaching.config.js)
// Edit this file directly to update academic courses, teaching experience,
// upcoming and past seminar talks, office hours, and student resources!
// =========================================================================

const teachingConfig = {
  teachingStatement: "My teaching philosophy focuses on demystifying abstract geometric ideas through visualization, dynamic problem solving, and rigorous proofs. I encourage students to see calculus and differential geometry not merely as formulas, but as a rich visual language describing curves, surfaces, curvature, and physical space.",

  // Teaching Positions & Courses Taught
  experience: [
    {
      institution: "National University of Tainan (NUTN)",
      role: "Assistant Professor (2026 - Present)",
      years: "2026 - Present",
      courses: "Geometry, Advanced Calculus I, Probability Theory.",
      courseList: [
        {
          id: "math-301-diff-geom",
          code: "150024",
          name: "幾何學 Geometry",
          semester: "Fall 2026",
          level: "Undergraduate",
          institution: "NUTN",
          time: "星期四，節次7、8、9",
          location: "C302",
          instructor: "Dr. Yuan Shyong Ooi (黃垣熊)",
          officeHours: "Mon 13:00 - 14:50 & Tue 16:00 - 17:50",
          description: "本課程會根據 Manfredo P. do Carmo 的 Differential Geometry of Curves and Surfaces 2/e, 2016 第一章到第四章來上。",
          prerequisites: "線性代數、微積分、高等微積分（二）",
          textbook: "Manfredo P. do Carmo 的 Differential Geometry of Curves and Surfaces 2/e, 2016",
          gradingPolicy: "作業 (30%), 期中考(30%), 期末上台報告(30%), 出席率（10%）",
          announcements: [
            {
              date: "Sept 10, 2026",
              title: "Welcome to Differential Geometry!",
              content: "陸續更新教材."
            }
          ],
          syllabus: [
            { week: "Week 1", topic: "Parametrized Curves", description: "Regular curves, reparametrization, and arc length." },
            { week: "Week 2", topic: "Curvature of Plane Curves", description: "Unit tangent, signed curvature, and examples." },
            { week: "Week 3", topic: "Space Curves", description: "The Frenet frame, torsion, and the Frenet–Serret equations." },
            { week: "Week 4", topic: "Local Theory of Curves", description: "The fundamental theorem of space curves and worked examples." },
            { week: "Week 5", topic: "Regular Surfaces", description: "Local parametrizations, coordinate changes, and examples." },
            { week: "Week 6", topic: "Tangent Planes and Differentials", description: "Tangent vectors and the differential of a map between surfaces." },
            { week: "Week 7", topic: "First Fundamental Form", description: "Lengths, angles, and surface area." },
            { week: "Week 8", topic: "Review of Curves and Surfaces", description: "Practice with Frenet frames, regular surfaces, and the first fundamental form." },
            { week: "Week 9", topic: "Gauss Map", description: "Unit normals, orientation, and the differential of the Gauss map." },
            { week: "Week 10", topic: "Second Fundamental Form", description: "Shape operator and normal curvature." },
            { week: "Week 11", topic: "Principal Curvatures", description: "Principal directions, Gaussian curvature, and mean curvature." },
            { week: "Week 12", topic: "Curvature Examples", description: "Compute curvatures for standard surfaces and interpret their signs." },
            { week: "Week 13", topic: "Isometries and Intrinsic Curvature", description: "Local isometries and the Theorema Egregium." },
            { week: "Week 14", topic: "Covariant Derivative and Parallel Transport", description: "Tangent vector fields along curves on a surface." },
            { week: "Week 15", topic: "Geodesics", description: "Geodesic equations and examples on standard surfaces." },
            { week: "Week 16", topic: "Gauss–Bonnet Theorem", description: "Geodesic curvature and local and global Gauss–Bonnet formulas." },
            { week: "Week 17", topic: "Synthesis of Surface Geometry", description: "Connect the first fundamental form, Gaussian curvature, and topology." },
            { week: "Week 18", topic: "Final Oral Reports", description: "Student presentations and discussion." }
          ],
          materials: [
            { title: "Curve Theory", link: "https://sites.google.com/view/curvetheory/home/geometry/curve-theory", type: "webpage", date: "Fall 2026" },
            { title: "Lecture Notes 01: Curves & Frenet Frame", link: "#", type: "notes", date: "Sept 2026" },      
          ]
        },
        {
          id: "150012-adv-calc",
          code: "150012",
          name: "高等微積分（一）Advanced Calculus I",
          semester: "Fall 2026",
          level: "Undergraduate",
          institution: "NUTN",
          time: "星期一，節次A、B；星期四，節次A、B",
          location: "C305",
          instructor: "Dr. Yuan Shyong Ooi (黃垣熊)",
          officeHours: "Mon 13:00 - 14:50 & Tue 16:00 - 17:50",
          description: "高等微積分是微積分的一門延伸課程。在一般的微積分課程中，教學內容比較偏重計算和應用，然而在這門課程中將引進分析上比較嚴謹的語言及工具，它提供微積分中一些重要結果的理論基礎。學生藉由本課程所學習到的知識可做為將來學習其他高等分析課程的基礎。第一學期主要著重在Wade課本內容第一章到第五章，關於單變數函數的分析技巧。",
          prerequisites: "微積分",
          textbook: "William R. Wade, An Introduction to Analysis, 4th Edition, 2022",
          gradingPolicy: "作業 (30%), 期中考 (35%), 期末考 (35%)",
          announcements: [
            {
              date: "Sept 12, 2026",
              title: "Homework 1 Released",
              content: "Problem set 1 on metric space topology is now posted under Materials."
            }
          ],
          syllabus: [
            { week: "Week 1", topic: "Real Number System", description: "Order properties, absolute value, and proof techniques." },
            { week: "Week 2", topic: "Completeness of the Real Numbers", description: "Upper and lower bounds, supremum, and infimum." },
            { week: "Week 3", topic: "Real Sequences", description: "Limits, uniqueness, and the algebra of limits." },
            { week: "Week 4", topic: "Monotone Sequences and Subsequences", description: "Monotone convergence and the Bolzano–Weierstrass theorem." },
            { week: "Week 5", topic: "Cauchy Sequences", description: "The Cauchy criterion and completeness of the real numbers." },
            { week: "Week 6", topic: "Limits of Functions", description: "Epsilon–delta definitions and limit laws." },
            { week: "Week 7", topic: "Continuity", description: "Continuity at a point and on an interval." },
            { week: "Week 8", topic: "Continuous Functions on Closed Intervals", description: "Intermediate and extreme value theorems." },
            { week: "Week 9", topic: "Uniform Continuity", description: "Pointwise versus uniform continuity and the closed interval theorem." },
            { week: "Week 10", topic: "Review of Sequences and Continuity", description: "Proof practice on limits, completeness, and continuity." },
            { week: "Week 11", topic: "Differentiability", description: "The derivative, differentiability and continuity, and differentiation rules." },
            { week: "Week 12", topic: "Mean Value Theorem", description: "Rolle’s theorem, the mean value theorem, and consequences." },
            { week: "Week 13", topic: "Taylor’s Theorem", description: "Taylor polynomials, remainder estimates, and applications." },
            { week: "Week 14", topic: "Riemann Sums and Integrability", description: "Partitions, upper and lower sums, and the integrability criterion." },
            { week: "Week 15", topic: "Properties of the Riemann Integral", description: "Integrability of continuous functions and basic integral properties." },
            { week: "Week 16", topic: "Fundamental Theorem of Calculus", description: "The relationship between integration and differentiation." },
            { week: "Week 17", topic: "Applications of Integration", description: "Substitution, integration by parts, and proof practice." },
            { week: "Week 18", topic: "Course Review", description: "Synthesis of single-variable limits, continuity, differentiation, and integration." }
          ],
          materials: [
            { title: "Syllabus & Grading Scheme", link: "#", type: "pdf", date: "Fall 2026" },
          ]
        },
        {
          id: "150014-prob-theory",
          code: "150014",
          name: "幾率論 Probability Theory",
          semester: "Fall 2026",
          level: "Undergraduate",
          institution: "NUTN",
          time: "星期二，節次7、8、9",
          location: "J104",
          instructor: "Dr. Yuan Shyong Ooi (黃垣熊)",
          officeHours: "Mon 13:00 - 14:50 & Tue 16:00 - 17:50",
          description: "本課程主要根據 Robert V. Hogg, Elliot A. Tanis, Dale L. Zimmerman 的 Probability and Statistical Inference (GE)(10版) 來上。上學期內容包含課本的第一章至第五章。習題也會從課本出。",
          prerequisites: "微積分",
          textbook: " Robert V. Hogg, Elliot A. Tanis, Dale L. Zimmerman 的 Probability and Statistical Inference (GE)(10版)",
          gradingPolicy: "作業 (30%), 期中考 (35%), 期末考 (35%)",
          announcements: [
            {
              date: "Sept 12, 2026",
              title: "Homework 1 Released",
              content: "Problem set 1 on metric space topology is now posted under Materials."
            }
          ],
          syllabus: [
            { week: "Week 1", topic: "Probability Models", description: "Sample spaces, events, and probability axioms." },
            { week: "Week 2", topic: "Counting Techniques", description: "Permutations, combinations, and finite probability models." },
            { week: "Week 3", topic: "Conditional Probability", description: "The multiplication rule, total probability, and Bayes’ theorem." },
            { week: "Week 4", topic: "Independence", description: "Independent events and repeated trials." },
            { week: "Week 5", topic: "Discrete Random Variables", description: "Probability mass functions and cumulative distribution functions." },
            { week: "Week 6", topic: "Expectation and Variance", description: "Expected values, moments, and variance for discrete models." },
            { week: "Week 7", topic: "Discrete Distributions", description: "Bernoulli, binomial, and hypergeometric distributions." },
            { week: "Week 8", topic: "Additional Discrete Models", description: "Geometric, negative binomial, and Poisson distributions." },
            { week: "Week 9", topic: "Continuous Random Variables", description: "Probability densities, cumulative distributions, and expectations." },
            { week: "Week 10", topic: "Continuous Distributions", description: "Uniform, exponential, and gamma distributions." },
            { week: "Week 11", topic: "Normal Distribution", description: "Standardization and probability calculations." },
            { week: "Week 12", topic: "Joint Distributions", description: "Joint probability mass functions and densities." },
            { week: "Week 13", topic: "Marginal and Conditional Distributions", description: "Marginalization, conditional models, and independence." },
            { week: "Week 14", topic: "Covariance and Correlation", description: "Joint moments and linear combinations of random variables." },
            { week: "Week 15", topic: "Functions of Random Variables", description: "Find distributions using the cumulative distribution function." },
            { week: "Week 16", topic: "Transformations and Sums", description: "Change of variables and convolution for independent random variables." },
            { week: "Week 17", topic: "Sampling Distributions and Limit Theorems", description: "Distributions of sample means and the central limit theorem." },
            { week: "Week 18", topic: "Course Review", description: "Integrative problems on probability models and distributions." }
          ],
          materials: [
            { title: "線上互動學機統", link: "https://sites.google.com/view/curvetheory/home/probability", type: "webpage", date: "Fall 2026" },        
          ]
        }
      ]
    },
    {
      institution: "National Taiwan University (NTU)",
      role: "Instructor (2024 - 2025)",
      years: "2024 - 2025",
      courses: "Calculus 1 & 2 (Single variable calculus), Calculus 3 & 4 (Multivariable calculus and Vector calculus)",
      courseList: [
        {
          id: "cal-12-ntu",
          code: "MATH4006/4007",
          name: "Calculus 1 & 2",
          semester: "Fall 2024",
          level: "Undergraduate",
          institution: "NTU",
          time: "NA",
          location: "NTU",
          officeHours: "NA",
          description: "Single variable calculus",
          prerequisites: "NA",
          textbook: "Stewart, Calculus: Early Transcendentals 9/e Metric Version"
        },
        {
          id: "cal-34-ntu",
          code: "MATH4008/4009",
          name: "Calculus 3 & 4",
          semester: "Spring 2025",
          level: "Undergraduate",
          institution: "NTU",
          time: "NA",
          location: "NTU",
          officeHours: "NA",
          description: "Multivariable Calculus and Vector Calculus",
          prerequisites: "NA",
          textbook: "Stewart, Calculus: Early Transcendentals 9/e Metric Version"
        }
      ]
    },
    {
      institution: "Pusan National University (PNU)",
      role: "Co-Lecturer (2023 - 2024)",
      years: "2023 - 2024",
      courses: "Graduate course on Geometric Measure Theory.",
      courseList: [
        {
          name: "Geometric Measure Theory",
          semester: "Fall 2023",
          level: "Graduate",
          institution: "PNU",
          time: "NA",
          location: "PNU",
          officeHours: "NA",
          description: "Hausdorff measures, rectifiable sets, varifolds, currents, and regularity theory for area-minimizing hypersurfaces.",
          prerequisites: "NA",
          textbook: "L. Simon, 'Lectures on Geometric Measure Theory'"
        }
      ]
    }
  ],

  // Academic Talks & Seminars
  talks: [
    {
      id: "talk-2027-TMS",
      date: "18-19 Jan 2027",
      event: "Taiwan Mathematical Society Meeting",
      title: "Asymptotic Geometry and Rigidity of Periodic Translating Solitons",
      location: "National Taiwan University, Taipei, Taiwan",
      link: "https://sites.google.com/math.ntu.edu.tw/2027-tms-annual-meeting/homepage?authuser=0",
      type: "upcoming"
    },
    {
      id: "talk-2026-ibs-ncts",
      date: "9-11 Nov 2026",
      event: "NCTS-IBS CGP Joint Workshop 2026",
      title: "Bernstein-Type Theorem for Stable Exterior Free-Boundary Minimal Hypersurfaces",
      location: "Taipei, Taiwan",
      link: "https://ncts.ntu.edu.tw/news/Events/conferences/5929?time=past",
      type: "past"
    },
    {
      id: "talk-2026-hainan",
      date: "July 2026",
      event: "Hainan University Geometry Workshop",
      title: "Rigidity and Classification of Translating Solitons under Symmetry",
      location: "Hainan, China",
      link: "",
      type: "past"
    },
    {
      id: "talk-2026-ibs-cgp",
      date: "July 2026",
      event: "IBS-CGP Seminar",
      title: "Rigidity and Classification of Translating Solitons under Symmetry",
      location: "Pohang, South Korea",
      link: "https://cgp.ibs.re.kr/activities/seminars/cgp_seminar",
      type: "past"
    },
    {
      id: "talk-2026-nptu",
      date: "March 2026",
      event: "National Pingtung University Department Colloquium",
      title: "Rigidity and Classification of Graphical Mean Curvature Flow Translators and λ-Translators",
      location: "Pingtung, Taiwan",
      link: "https://math.nptu.edu.tw/p/406-1138-193456,r964.php?Lang=zh-tw",
      type: "past"
    },
    {
      id: "talk-2026-nutn",
      date: "March 2026",
      event: "National University of Tainan Applied Math Seminar",
      title: "生活中的極小曲面",
      location: "Tainan, Taiwan",
      link: "https://www.nutn.edu.tw/information_details.html?boardno=103020&classid=3",
      type: "past"
    },
    {
      id: "talk-2026-ncts",
      date: "March 2026",
      event: "NCTS Differential Geometry Seminar",
      title: "Recent Progress in Rigidity of Free Boundary Minimal Hypersurfaces",
      location: "NTU, Taipei, Taiwan",
      link: "https://ncts.ntu.edu.tw/events_1_detail.php?nid=3081",
      type: "past"
    },
    {
      id: "talk-2026-tms",
      date: "Jan 2026",
      event: "2026 TMS Annual Meeting",
      title: "Rigidity and Stability of Graphical Translators and λ-Translating Hypersurfaces",
      location: "Taiwan Mathematical Society",
      link: "https://2026tms-en.tms.org.tw/abstract/special-sessions",
      type: "past"
    },
    {
      id: "talk-2025-japan-taiwan",
      date: "Nov 2025",
      event: "The 5th Japan-Taiwan Joint Conference on Differential Geometry",
      title: "Characterizing stable minimal surfaces outside a unit ball",
      location: "Tokushima, Japan",
      link: "https://www-math.st.tokushima-u.ac.jp/~yasumoto/5thJapanTaiwan20251102/",
      type: "past"
    },
    {
      id: "talk-2025-nthu",
      date: "March 2025",
      event: "NTHU Geometry Seminar",
      location: "National Tsing Hua University, Hsinchu",
      link: "",
      type: "past"
    },
    {
      id: "talk-2024-ncts-forum",
      date: "Aug 2024",
      event: "NCTS: Young Geometric Analysts Forum",
      location: "Taipei, Taiwan",
      link: "",
      type: "past"
    },
    {
      id: "talk-2024-taipei-postdoc",
      date: "April 2024",
      event: "Academia Sinica and NCTS: Taipei Postdoc Seminar",
      location: "Academia Sinica, Taipei",
      link: "",
      type: "past"
    }
  ],

  // Student Office Hours
  officeHours: {
    time: "Mon 13:00 - 14:50 & Tue 16:00 - 17:50",
    location: "C209-3, Department of Applied Mathematics, NUTN",
    notes: "Students are welcome to drop by for questions or problem sets!"
  },

  // Student Resources & Fun Links
  studentResources: [
    {
      title: "MathCha Online Plotter",
      description: "Interactive WYSIWYG mathematical diagram editor and LaTeX drawing tool.",
      url: "https://www.mathcha.io",
      icon: "fa-solid fa-chart-line"
    },
  ]
};

export default teachingConfig;

if (typeof module !== 'undefined') {
  module.exports = teachingConfig;
}
