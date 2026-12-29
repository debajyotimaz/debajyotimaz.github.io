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
  // box. A paper is matched by `match` (start of its title in `publications`).
  //   theme = home bubble; also = other bubbles it touches (drawn on hover).
  //   label = short name shown on the map; side = "r", "l" or "b" of the dot.
  // Keep topics short and broad; the detail line under the map carries the rest.
  // -------------------------------------------------------------------------
  landscape: {
    size: [1240, 760],
    themes: [
      { id: "cm", n: "01", icon: "chat",   label: "Code-Mixing",       color: "#2f9d7e", blurb: "How models handle text that switches between languages mid-sentence.",
        c: [470, 235, 180], hub: [470, 240], text: [380, 276, 180] },
      { id: "kc", n: "02", icon: "globe",  label: "Multilingual LLMs", color: "#4a82d4", blurb: "Whether what a model knows in English is still reachable in Hindi, Odia or Hinglish.",
        c: [200, 520, 165], hub: [200, 515], text: [90, 551, 220] },
      { id: "fc", n: "03", icon: "shield", label: "Fact-Checking",     color: "#d08f2c", blurb: "Checking claims against evidence, with the model's reasoning made explicit.",
        c: [760, 530, 170], hub: [760, 520], text: [670, 556, 180] },
      { id: "mm", n: "04", icon: "image",  label: "Multimodality",     color: "#8a6bd1", blurb: "Verification and classification when the input is speech, images or both.",
        c: [1010, 270, 160], hub: [1010, 240], text: [920, 276, 180] },
      { id: "gl", n: "",   icon: "graph",  label: "Graph Learning",    color: "#d2607f", blurb: "Link prediction in multiplex networks with attention across layers.", satellite: true,
        c: [1110, 622, 90], hub: [1110, 600], text: [1030, 627, 160] },
    ],
    links: [
      { a: "cm", b: "kc", kind: "strong", bend: -26 },
      { a: "cm", b: "fc", kind: "strong", bend: 26 },
      { a: "fc", b: "mm", kind: "strong", bend: -24 },
      { a: "kc", b: "fc", kind: "soft", bend: 50 },
      { a: "cm", b: "mm", kind: "soft", bend: -20 },
    ],
    papers: [
      { match: "Improving Code-Mixed Hate",   label: "Hate detection with native samples", theme: "cm", at: [420, 108], side: "r", w: 150 },
      { match: "Revealing the Impact",        label: "Humour & sarcasm", theme: "cm", at: [335, 190], side: "l", w: 130 },
      { match: "Neither Here Nor There",      label: "Neither Here Nor There", theme: "cm", also: ["kc"], at: [592, 175], side: "r", w: 150 },
      { match: "A Two-Way Street",            label: "A Two-Way Street", theme: "cm", also: ["kc", "mm"], at: [560, 345], side: "r", w: 130 },
      { match: "Evaluating Cross-lingual",    label: "IndicKLAR", theme: "kc", also: ["cm"], at: [150, 430], side: "r", w: 100 },
      { match: "To Trust or Not",             label: "To Trust or Not to Trust", theme: "mm", also: ["fc", "kc"], at: [925, 372], side: "l", w: 160 },
      { match: "Entailed Opinion",            label: "Entailed Opinion Matters", theme: "fc", also: ["mm"], at: [715, 640], side: "r", w: 150 },
      { match: "On VLMs",                     label: "Memes with VLMs", theme: "mm", at: [1085, 340], side: "b", w: 140 },
      { match: "Mind the Links",              label: "Mind the Links", theme: "gl", at: [1110, 655], side: "b", w: 140 },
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
    { src: "workshop-anchoring.jpg", caption: "Anchoring a workshop", alt: "Debajyoti at the lectern anchoring an event while a panel sits on stage and a slide on hate speech in Indian languages is projected", place: "IISER Bhopal", date: "2026", cat: "Department", w: 640, h: 480 },
    { src: "acm-arcs-2026-poster.jpg", caption: "With my poster at ACM ARCS 2026, on synthetic native samples for code-mixed humour detection", alt: "Debajyoti standing next to his poster on synthetic native samples for multi-tasking in Hindi-English code-mixed humour and sarcasm detection", place: "IIT Hyderabad", date: "Feb 2026", cat: "Conferences", w: 640, h: 1138 },
    { src: "institute-day-posters.jpg", caption: "At the Intelligent Systems Lab and Medical Data Science Lab posters, Institute Day", alt: "Debajyoti and a labmate standing in front of research posters at Institute Day", place: "IISER Bhopal", date: "2024", cat: "Department", w: 640, h: 482 },
    { src: "institute-day-demo.jpg", caption: "Demoing our lab's work at Institute Day", alt: "Debajyoti at a computer in front of research posters on face and image analysis", place: "IISER Bhopal", date: "2024", cat: "Department", w: 640, h: 850 },
    { src: "manthan-talk.jpg", caption: "Explaining in-context learning at Manthan (the department research talk series)", alt: "Debajyoti pointing at a slide on in-context learning during a talk", date: "Feb 2024", cat: "Seminars", w: 640, h: 377 },
    { src: "manthan-talk-2.jpg", caption: "Talk at Manthan (the department research talk series)", alt: "Debajyoti standing in front of a projector screen in a seminar room during a talk", date: "Feb 2024", cat: "Seminars", w: 640, h: 289 },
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
