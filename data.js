// ---------------------------------------------------------------------------
// All site content lives here. Edit this file to update the page; no build step.
// Newest items first in every list.
// ---------------------------------------------------------------------------

window.SITE = {
  me: "D. Mazumder",

  // Papers whose theme isn't listed here still appear under "All".
  themes: {
    codemixed:   { label: "Code-mixing",             blurb: "How models handle text that switches between languages mid-sentence: hate, humour and sarcasm detection, and how code-mixed text relates to its parent languages." },
    consistency: { label: "Cross-lingual Knowledge", blurb: "Whether a model that knows a fact in English still reaches it when asked in Hindi, Odia or Hinglish." },
    factcheck:   { label: "Fact Verification",       blurb: "Checking claims against evidence, in text and in speech, and making the reasoning behind a verdict explicit." },
    graphml:     { label: "GraphML",                 blurb: "Link prediction in multiplex networks with attention across graph layers." },
  },

  publications: [
    {
      title: "A Two-Way Street: Surveying the Interplay between Code-Mixing and Native Languages in Text and Speech",
      authors: ["D. Mazumder", "A. Anil"],
      venue: "arXiv 2026", venueFull: "arXiv preprint", year: 2026,
      theme: "codemixed",
      finding: "A survey that organizes transfer work in both directions, native to code-mixed and the reverse, by direction, route and modality. On a shared speech benchmark, native data helps more than new architectures.",
      links: { arXiv: "https://arxiv.org/abs/2610.27631" },
    },
    {
      title: "Entailed Opinion Matters: Improving the Fact-Checking Performance of Language Models by Relying on their Entailment Ability",
      authors: ["G. Kumar", "A. Garg", "D. Mazumder", "A. Kishore", "B. Kumar", "J. Patro"],
      venue: "Findings of AACL-IJCNLP 2026", venueFull: "Findings of AACL-IJCNLP 2026", year: 2026,
      theme: "factcheck",
      finding: "LLMs label each piece of evidence as supporting or refuting and justify it; verdict models trained on those justifications improve macro-F1 across seven benchmarks, including multilingual and multimodal ones.",
      links: { Paper: "https://aclanthology.org/2026.findings-aacl.172/" },
    },
    {
      title: "To Trust or Not to Trust: Retrieval-Augmented Fact Checking in Speech",
      authors: ["D. Mazumder", "Mamta", "A. Subramanyam"],
      venue: "EMNLP 2026", venueFull: "Proceedings of EMNLP 2026", year: 2026,
      theme: "factcheck",
      finding: "Introduces VeriSpeak, 3,879 spoken claims. Audio LLMs show a consistent text-to-speech gap in fact-checking; retrieval alone helps little, retrieval plus explicit reasoning helps substantially.",
      links: { Paper: "https://aclanthology.org/2026.emnlp-main.2534/", arXiv: "https://arxiv.org/abs/2609.30227" },
    },
    {
      title: "Evaluating Cross-lingual Knowledge Consistency in Code-Mixed vis-à-vis Indian Languages using IndicKLAR",
      authors: ["D. Mazumder", "D. Pathak", "P. Kodali", "A. Joshi", "A. Agarwal", "J. Patro"],
      venue: "Findings of EMNLP 2026", venueFull: "Findings of EMNLP 2026", year: 2026,
      theme: ["codemixed", "consistency"],
      finding: "18 Indian languages, 11 code-mixed pairs, 9 open LLMs. Native-language accuracy trails English by up to ~0.50, while code-mixed queries land within ~0.05. Translate-in-Thought prompting adds +0.15 consistency.",
      links: { Paper: "https://aclanthology.org/2026.findings-emnlp.1655/", arXiv: "https://arxiv.org/abs/2605.29637", "Project Page": "https://debajyotimaz.github.io/IndicKLAR_EMNLP_2026/" },
    },
    {
      title: "Neither Here Nor There: Cross-Lingual Representation Dynamics of Code-Mixed Text — A Hindi–English Case Study",
      authors: ["D. Mazumder", "D. Pathak", "P. Kodali", "J. Patro"],
      venue: "Findings of EMNLP 2026", venueFull: "Findings of EMNLP 2026", year: 2026,
      theme: "codemixed",
      finding: "Code-mixed text sits loosely between both parent languages and is processed mostly through an English-dominant subspace. An interpretability-motivated alignment objective lifts mBERT's cross-lingual alignment from 14.2 to 51.0.",
      links: { Paper: "https://aclanthology.org/2026.findings-emnlp.1748/", arXiv: "https://arxiv.org/abs/2603.19771", "Project Page": "https://debajyotimaz.github.io/tri_align_EMNLP_2026/" },
    },
    {
      title: "On VLMs for Diverse Tasks in Multimodal Meme Classification",
      authors: ["D. Gavit", "G. Kumar", "D. Mazumder", "S. Das", "J. Patro"],
      venue: "DHOW-MiLLA @ WebConf 2026", venueFull: "Companion Proceedings of the ACM Web Conference 2026", year: 2026,
      theme: "other",
      finding: "A broad study of state-of-the-art vision-language models across meme classification tasks.",
      links: { Paper: "https://doi.org/10.1145/3774905.3796487", arXiv: "https://arxiv.org/abs/2505.20937" },
    },
    {
      title: "Mind the Links: Cross-Layer Attention for Link Prediction in Multiplex Networks",
      authors: ["D. Sharma", "A. Kishore", "A. Garg", "D. Mazumder", "D. Mohapatra", "J. Patro"],
      venue: "WSDM 2026", venueFull: "Proceedings of ACM WSDM 2026", year: 2026,
      theme: "graphml",
      finding: "Poses link prediction on partially observed multiplex graphs and solves it with attention across layers.",
      links: { Paper: "https://dl.acm.org/doi/10.1145/3773966.3779365", arXiv: "https://arxiv.org/abs/2509.23409" },
    },
    {
      title: "Revealing the Impact of Synthetic Native Samples and Multi-Tasking Strategies in Hindi-English Code-Mixed Humour and Sarcasm Detection",
      authors: ["D. Mazumder", "A. Kumar", "J. Patro"],
      venue: "Findings of EMNLP 2025", venueFull: "Findings of EMNLP 2025", year: 2025,
      theme: "codemixed",
      finding: "Synthetic native-language samples and a multi-task architecture that shares knowledge across related tasks, compared against state-of-the-art models.",
      links: { Paper: "https://aclanthology.org/2025.findings-emnlp.1308/", Code: "https://github.com/islnlp/code-mix-humor-sarcasm-detection-EMNLP-2025" },
    },
    {
      title: "Improving Code-Mixed Hate Detection by Native Sample Mixing: A Case Study for Hindi-English Code-Mixed Scenario",
      authors: ["D. Mazumder", "A. Kumar", "J. Patro"],
      venue: "ACM TALLIP 2025", venueFull: "ACM Transactions on Asian and Low-Resource Language Information Processing", year: 2025, journal: true,
      theme: "codemixed",
      finding: "Adding native-language hate samples to training improves code-mixed hate detection, and native samples alone transfer useful signal.",
      links: { Paper: "https://dl.acm.org/doi/10.1145/3726866", Code: "https://github.com/islnlp/code-mix-hate-detection-ACM-TALLIP-2025" },
    },
  ],

  // -------------------------------------------------------------------------
  // Research landscape page (landscape.html). Coordinates are in a 1240 x 760
  // box. A paper is placed by `match` (start of its title in `publications`).
  //   theme = home bubble; also = other bubbles it connects to (dotted line).
  //   side  = which side of the dot its label sits on ("r", "l" or "b").
  // -------------------------------------------------------------------------
  landscape: {
    size: [1240, 760],
    themes: [
      { id: "cm", n: "01", icon: "chat",  label: "Code-Mixed & Multilingual NLP", blurb: "Understanding language interaction and building better models for the real world.",
        c: [600, 235, 195], hub: [600, 272], text: [455, 310, 290] },
      { id: "kc", n: "02", icon: "globe", label: "Cross-Lingual Knowledge & Consistency", blurb: "Evaluating what models know, across languages and modalities.",
        c: [300, 545, 172], hub: [300, 535], text: [170, 574, 260] },
      { id: "fc", n: "03", icon: "shield", label: "Reliable LLMs & Fact-Checking", blurb: "Towards trustworthy and verifiable AI systems.",
        c: [850, 552, 178], hub: [850, 540], text: [715, 579, 270] },
      { id: "mm", n: "", icon: "image", label: "VLMs & Multimodal Understanding", satellite: true,
        c: [1110, 292, 92], hub: [1110, 250], text: [1030, 278, 160] },
      { id: "gl", n: "", icon: "graph", label: "Network Science & Graph Learning", satellite: true,
        c: [1128, 560, 92], hub: [1128, 518], text: [1048, 546, 160] },
    ],
    links: [
      { a: "cm", b: "kc", kind: "strong", bend: -30 },
      { a: "cm", b: "fc", kind: "strong", bend: 30 },
      { a: "kc", b: "fc", kind: "strong", bend: 55 },
      { a: "fc", b: "mm", kind: "soft", bend: -25 },
      { a: "fc", b: "gl", kind: "soft", bend: 25 },
    ],
    papers: [
      { match: "Improving Code-Mixed Hate",   label: "Improving Code-Mixed Hate Detection by Native Sample Mixing", theme: "cm", at: [585, 100], side: "r", w: 210 },
      { match: "Revealing the Impact",        label: "Revealing the Impact of Synthetic Native Samples in Humour & Sarcasm", theme: "cm", at: [452, 190], side: "l", w: 200 },
      { match: "Neither Here Nor There",      label: "Neither Here Nor There: Cross-Lingual Representation Dynamics of Code-Mixed Text", theme: "cm", also: ["kc"], at: [748, 205], side: "r", w: 220 },
      { match: "A Two-Way Street",            label: "A Two-Way Street: Code-Mixing and Native Languages in Text and Speech", theme: "cm", also: ["kc"], at: [622, 436], side: "r", w: 220 },
      { match: "Evaluating Cross-lingual",    label: "IndicKLAR: Cross-lingual Knowledge Consistency in Indian Languages", theme: "kc", also: ["cm"], at: [168, 478], side: "l", w: 150 },
      { match: "To Trust or Not",             label: "To Trust or Not to Trust: Retrieval-Augmented Fact Checking in Speech", theme: "kc", also: ["fc"], at: [452, 690], side: "r", w: 195 },
      { match: "Entailed Opinion",            label: "Entailed Opinion Matters: Fact-Checking with Language Model Entailment", theme: "fc", at: [790, 676], side: "r", w: 215 },
      { match: "On VLMs",                     label: "On VLMs for Diverse Tasks in Multimodal Meme Classification", theme: "mm", at: [1110, 340], side: "b", w: 170 },
      { match: "Mind the Links",              label: "Mind the Links: Cross-Layer Attention for Link Prediction in Multiplex Networks", theme: "gl", at: [1128, 608], side: "b", w: 170 },
    ],
  },

  // `date` is free text shown as-is. Keep newest first.
  news: [
    { date: "Sep 2026", html: "<i>Entailed Opinion Matters</i> accepted to Findings of <b>AACL-IJCNLP 2026</b>." },
    { date: "Sep 2026", html: "Wrapped up my Research PhD internship at <b>Adobe</b>, building a next-question recommender (RecSys) for a B2B conversational system backed by consumer-level aggregated tabular data." },
    { date: "Aug 2026", html: "<i>VeriSpeak</i> (<i>To Trust or Not to Trust</i>) nominated for the <b>Best Paper Award</b> at <b>EMNLP 2026</b>." },
    { date: "Aug 2026", html: "Three papers at <b>EMNLP 2026</b> in Budapest: VeriSpeak (Main), IndicKLAR (Findings) and <i>Neither Here Nor There</i> (Findings). Attending with an ACM/IARCS travel grant and as a D&amp;I student volunteer." },
    { date: "Jun 2026", html: "Selected for the <b>Machine Learning Summer School</b>, MLSS NYC 2026 at Columbia University." },
    { date: "Feb 2026", html: "Presented <i>Mind the Links</i> at <b>WSDM 2026</b> in Boise, supported by a SIGIR Student Travel Grant." },
    { date: "Feb 2026", html: "Invited talk and poster at <b>ACM ARCS 2026</b>, IIT Hyderabad, on code-mixed humour and sarcasm detection." },
    { date: "Sep 2025", html: "Awarded the ANRF International Travel Scheme grant to present at <b>EMNLP 2025</b> in Suzhou, China." },
    { date: "Jul 2025", html: "Joined <b>NielsenIQ</b> as a Research Scientist intern, working on LLM reasoning with RL from verifiable rewards." },
    { date: "Mar 2025", html: "Code-mixed hate detection paper accepted to <b>ACM TALLIP</b>. Selected for the LiveRAG Challenge at SIGIR 2025." },
  ],

  // Photo gallery, shown on gallery.html (linked from the nav, left of CV).
  // Add photos with `python3 tools/add_photo.py <image> --caption "..." --place "..." --date "Nov 2025" --cat "Conferences"`,
  // which strips location data, writes the resized files to assets/gallery/ and appends the entry below. Newest first.
  gallery: [
    { src: "open-seminar-2026.jpg", caption: "Presenting my open seminar", alt: "Debajyoti presenting at a lectern in a seminar room, with slides on gated multi-task learning shown on two screens", place: "IISER Bhopal", date: "19 Nov 2026", cat: "Seminars", w: 640, h: 480 },
    { src: "acm-arcs-2026-talk.jpg", caption: "Invited talk at ACM ARCS 2026, on code-mixed humour and sarcasm detection", alt: "Debajyoti speaking at a lectern on stage, with a slide about code-mixed humour and sarcasm detection on the screen behind him", place: "IIT Hyderabad", date: "Feb 2026", cat: "Conferences", w: 640, h: 480 },
    { src: "department-badminton-tournament.jpg", caption: "Co-organising our department's badminton tournament", alt: "Doubles badminton match on an indoor court, with spectators sitting along the wall", place: "IISER Bhopal", cat: "Department", w: 640, h: 482 },
    { src: "nlp-teaching-assistant.jpg", caption: "Teaching assistant for the Natural Language Processing course", alt: "Debajyoti presenting a language-model tutorial notebook on a projector screen to students in a classroom", place: "IISER Bhopal", cat: "Teaching", w: 640, h: 295 },
  ],

  // kind: "work" or "edu". logo: file in assets/logos/.
  experience: [
    { kind: "work", org: "Adobe", logo: "adobe.png", role: "Research PhD Intern", when: "Jun 2026 – Sep 2026", note: "Next-question recommender (RecSys) for a B2B conversational system, backed by consumer-level aggregated tabular data." },
    { kind: "work", org: "NielsenIQ", logo: "niq.png", role: "Research Scientist, Sr. Intern", when: "Jul 2025 – Jan 2026", note: "LLM reasoning with RLVR (GRPO variants after warm-up SFT) on e-commerce tasks." },
    { kind: "edu", org: "IISER Bhopal", logo: "iiserb.png", role: "Ph.D., Data Science & Engineering", when: "Aug 2022 – present", note: "Advisor: Dr. Akash Anil." },
    { kind: "edu", org: "University of Delhi", logo: "du.png", role: "M.Sc., Mathematics", when: "2018 – 2020", note: "Zakir Husain Delhi College" },
    { kind: "edu", org: "University of Delhi", logo: "du.png", role: "B.Sc. (Hons.), Mathematics", when: "2015 – 2018", note: "Deshbandhu College" },
  ],

  honors: [
    ["2026", "Best Paper Award Nominee, EMNLP 2026 (VeriSpeak)"],
    ["2026", "ACM/IARCS Travel Grant"],
    ["2026", "EMNLP D&I Student Volunteer"],
    ["2026", "MLSS NYC 2026, Columbia University"],
    ["2026", "SIGIR Student Travel Grant, WSDM 2026"],
    ["2026", "ACM Travel Grant, ARCS 2026 (invited talk)"],
    ["2025", "ANRF ITS Travel Grant, EMNLP 2025"],
    ["2025", "LiveRAG Challenge track, SIGIR 2025"],
    ["2023", "Travel Grant, IndoML 2023, IIT Bombay"],
    ["2023", "2nd place, poster presentation, DSE Day, IISER Bhopal"],
    ["2022", "Travel Grant, IndoML 2022, IIT Gandhinagar"],
    ["2022", "MHRD Fellowship (GATE 2022)"],
  ],

  teaching: [
    ["Machine Learning with Graphs", "DSE423/623", "Aug – Nov 2026"],
    ["Natural Language Processing", "DSE318/401/607", "Jan – Apr 2026"],
    ["Introduction to Programming", "ECS102", "Jan – Apr 2025"],
    ["Natural Language Processing", "DSE407/607", "Aug – Nov 2024"],
    ["Introduction to Programming", "ECS102", "Jan – Apr 2024"],
    ["Natural Language Processing", "DSE407/607", "Aug – Nov 2023"],
    ["Applied Optimization", "DSE311", "Jan – Apr 2023"],
  ],

  reviewing: [
    ["Conferences", "ACL Rolling Review (ARR) Oct 2026 · The ACM Web Conference 2026, 2027 · ICWSM 2026 · INSTCon 2026"],
    ["Workshops", "LT-EDI 2026 · DravidianLangTech 2026"],
    ["Journals", "IEEE Transactions on Multimedia"],
    ["Ethics review", "ACL Rolling Review (ARR) Oct 2026"],
  ],

  service: [
    "Student volunteer, Diversity & Inclusion, EMNLP 2026",
  ],
};
