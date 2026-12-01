/** Everything the page says, apart from the writing list (lib/writing.ts). */

export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "ai", label: "AI" },
  { id: "team", label: "Team" },
  { id: "practice", label: "Practice" },
  { id: "approach", label: "Approach" },
  { id: "work", label: "Work" },
  { id: "writing", label: "Thought leadership" },
  { id: "contact", label: "Contact" },
] as const;

/** The hero graph: where the firm's lawyers studied, practised and worked, around the firm. Starting positions in a 760 × 880 viewBox,
 *  set at uneven distances so it reads as a network rather than a ring; visitors can drag every named node, and a click shows its note. */
export const GRAPH_VIEW = { w: 760, h: 880 };
export const GRAPH_HUB = { label: "ECL", x: 410, y: 480, note: "Emerging Cities Lawyers: where it all comes together." };
export const GRAPH_NODES = [
  { label: "Yale Law School", x: 150, y: 220, note: "Prannv earned his LL.M. at Yale Law School." },
  { label: "NLSIU", x: 440, y: 62, note: "Binit, Prannv and Divya studied law at the National Law School of India University." },
  { label: "University of Vienna", x: 640, y: 178, note: "Binit earned his European Master in Law and Economics at the University of Vienna." },
  { label: "Supreme Court of India", x: 640, y: 432, note: "Several of our lawyers have appeared before the Supreme Court of India, and Prannv clerked for Justice B.V. Nagarathna." },
  { label: "NCLAT", x: 560, y: 668, note: "Our lawyers have appeared before the National Company Law Appellate Tribunal and other tribunals." },
  { label: "Bae, Kim & Lee", x: 668, y: 832, note: "Binit trained in the technology and corporate teams of Bae, Kim & Lee in Seoul." },
  { label: "Khaitan & Company", x: 316, y: 798, note: "Binit worked in the corporate team at Khaitan & Company in Bengaluru." },
  { label: "Deloitte New York", x: 168, y: 628, note: "Prannv worked in the international tax team at Deloitte in New York." },
  { label: "Lucio AI", x: 250, y: 408, note: "Binit was Head of Strategy at Lucio, a legal AI company." },
  { label: "Information Society Project", x: 495, y: 262, note: "Prannv was a Resident Fellow at Yale’s Information Society Project." },
  { label: "Centre for Policy Research", x: 110, y: 520, note: "Prannv was a Research Associate at the Centre for Policy Research." },
  { label: "UNDP", x: 720, y: 560, note: "Binit is empanelled with the United Nations Development Programme as an expert in AI and law." },
  { label: "CNLU Patna", x: 300, y: 140, note: "Prannv is a Visiting Lecturer at Chanakya National Law University, Patna, where Aman also studied law." },
  { label: "University of South Carolina", x: 90, y: 330, note: "Tara earned her M.S. in Computer Science at the University of South Carolina." },
  { label: "LSE", x: 270, y: 530, note: "Tara earned a certificate in public policy analysis at the London School of Economics." },
  { label: "Oracle", x: 350, y: 310, note: "Tara was Director of Software Development, Asia Pacific, at Oracle." },
  { label: "IIM Ahmedabad", x: 505, y: 150, note: "Divya earned his MBA at the Indian Institute of Management Ahmedabad." },
  { label: "McKinsey", x: 710, y: 310, note: "Divya worked at McKinsey & Company in Gurugram." },
  { label: "NLIU Bhopal", x: 400, y: 190, note: "Vikram studied law at the National Law Institute University, Bhopal." },
  { label: "University College London", x: 110, y: 790, note: "Vikram earned his LL.M. at University College London." },
  { label: "Humboldt University", x: 380, y: 620, note: "Vikram earned his PhD at Humboldt University of Berlin." },
  { label: "GNLU", x: 540, y: 560, note: "Amit studied law at Gujarat National Law University." },
  { label: "Cyril Amarchand Mangaldas", x: 480, y: 730, note: "Amit was an Associate at Cyril Amarchand Mangaldas in Bengaluru." },
  { label: "Tech Mahindra", x: 700, y: 710, note: "Vandana spent four years as In-House Counsel at Tech Mahindra." },
  { label: "NLU Delhi", x: 270, y: 700, note: "Vandana earned her LL.M. at National Law University, Delhi." },
];
/** Team section graph: the hero-graph points that belong to each person (labels must match GRAPH_NODES). */
export const GRAPH_PEOPLE: Record<string, string[]> = {
  "Binit Agrawal": ["NLSIU", "University of Vienna", "Supreme Court of India", "NCLAT", "Bae, Kim & Lee", "Khaitan & Company", "Lucio AI", "UNDP"],
  "Prannv Dhawan": ["Yale Law School", "NLSIU", "Supreme Court of India", "Deloitte New York", "Information Society Project", "Centre for Policy Research", "CNLU Patna"],
  "Tara Krishnaswamy": ["University of South Carolina", "LSE", "Oracle"],
  "Divya Kumar Garg": ["NLSIU", "IIM Ahmedabad", "McKinsey"],
  "Vikram Aditya Narayan": ["Supreme Court of India", "NLIU Bhopal", "University College London", "Humboldt University"],
  "Amit Agrawal": ["GNLU", "Cyril Amarchand Mangaldas"],
  "Aman Naqvi": ["CNLU Patna", "Supreme Court of India", "NCLAT"],
  "Vandana Bansal": ["Tech Mahindra", "NLU Delhi"],
  "Muskan Nagpal": ["Supreme Court of India"],
};

/** Every node links to the hub; these few links join nodes of the same kind, without closing into a ring. */
export const GRAPH_LINKS: [number, number][] = [[0, 8], [0, 9], [7, 10], [4, 11], [1, 2], [3, 4], [6, 5], [7, 6], [13, 15], [14, 15], [16, 17], [19, 20], [21, 22], [12, 18]];

export const PRACTICE = [
  ["Start-ups & venture financing", "Incorporation, ESOPs, term sheets and funding rounds."],
  ["Corporate & commercial", "Transactions, governance and company secretarial work."],
  ["Disputes & litigation", "Supreme Court, High Courts, NCLAT and arbitration."],
  ["Intellectual property", "Trade mark filings, oppositions and enforcement."],
  ["India entry & cross-border", "Entity set-up and back offices for foreign companies."],
  ["Competition & antitrust", "Merger filings and CCI cases, including digital markets."],
  ["Employment & labour", "Contracts, policies, labour codes and exits."],
  ["Technology, data & AI", "DPDP compliance, SaaS agreements and AI governance."],
] as const;

export const WORK = [
  ["Venture financing", "Guided early- to mid-stage founders from incorporation and NDAs through term sheets to convertible note rounds."],
  ["Funds & PE", "Worked on deal structuring and investments for leading fund managers and investors, and advised a US-fund on their India strategy."],
  ["India entry", "Helped set up a foreign technology company’s back office in India: strategy, entity, compliance, employment, and trade marks."],
  ["Trade marks", "Acted for a range of clients on trade mark applications, registrations, and disputes."],
  ["Litigation", "Appeared before the Supreme Court, High Courts in several states, company law tribunals, and local courts across commercial, constitutional, and consumer matters.\n\nActed in Supreme Court cases on Pegasus spyware surveillance and the Waqf (Amendment) Act, and on caste surveys and reservations.\n\nAssisted the amicus in the Indian Medical Association case on misleading drug advertisements.\n\nAlso handled UAPA bail, prison safety, pay parity between Assam Rifles riflemen and the BSF, and a medical teachers’ association’s case on who may teach in medical colleges."],
  ["Arbitration & mediation", "Acted in a DIAC arbitration that ended in settlement, and in court-annexed mediation."],
  ["Competition", "Acted on merger filings and antitrust litigation before the CCI. Advised on competition law, with a focus on digital markets."],
  ["Employment", "Advised a major fund and a mid-stage startup on employment and labour law compliance."],
  ["Corporate advisory", "Advised technology and consumer start-ups, school trusts, societies and energy companies on corporate compliance, transactions and disputes, including an AI start-up on an acquisition and the Punjab Dyers Association on MSME laws."],
  ["Government advisory", "Advised the Climate Change Council, Government of Meghalaya, on enforcement."],
] as const;

export const PRINCIPLES = [
  ["Clear", "The answer first, in plain language."],
  ["Practical", "No work or cost the problem doesn’t need."],
  ["Responsive", "Quick turnarounds, straight from the lawyers doing the work."],
  ["Fee transparency", "Fixed fees or simple retainers, agreed upfront."],
] as const;

/** The AI section: four line-drawing cards (components/AiChamber.tsx draws them, in this order). */
export const AI_CARDS = [
  ["On our machines", "Our AI tools and agents run locally. Sensitive files stay with us."],
  ["Built in-house", "We assemble our tools from open-source parts, so we know what each step does with your files."],
  ["Faster", "AI handles what it does best. You pay for legal judgement, never for software or for tasks a machine does better."],
  ["Co-created", "We team up with AI platforms to tailor products for legal work, then use them on your matters."],
] as const;

export const AI_CHECKS = [
  "Our lawyers remain responsible for every draft.",
  "Your engagement letter names our tools.",
  "You can opt out of any of them.",
];

export const ALLIED = [
  ["AI transformation", "Where AI fits, which tools, governance and training."],
  ["Operations", "HR, payroll, finance, procurement, compliance calendars and vendors."],
  ["India strategy", "Subsidiary, GCC or service-provider models, and first hires, for foreign start-ups."],
  ["Cross-border compliance", "FEMA, data transfers and intra-group arrangements."],
] as const;

export const PARTNERS = [
  {
    name: "Binit Agrawal",
    photo: "/img/binit-agrawal.jpg",
    role: "Co-founder",
    bio: [
      "Binit advises on transactions, corporate work and regulatory compliance. He worked in the corporate practice group at Khaitan & Co and practised competition law at Axiom5 Law Chambers. He also trained with the technology and corporate teams of Bae, Kim & Lee in Seoul. As Head of Strategy at Lucio, he led expansion, fundraising and hiring.",
      "He has worked as a consultant with UNDP, the Digital Cooperation Organisation in Saudi Arabia, Open Society Foundations and GIZ. He is an Affiliate Fellow of the Cyril Shroff Centre for AI, Law & Regulation, and has appeared before the Supreme Court, several High Courts and the NCLAT.",
    ],
    edu: ["B.A. LL.B. (Hons.), National Law School of India University", "M.A. LL.M., University of Vienna (European Master in Law and Economics)"],
    email: "ba@emergingcitieslawyers.com",
    linkedin: "https://www.linkedin.com/in/binitagrawal/",
  },
  {
    name: "Prannv Dhawan",
    photo: "/img/prannv-dhawan.jpg",
    role: "Co-founder",
    bio: [
      "Prannv specialises in commercial disputes and tax matters. He clerked for Justice B.V. Nagarathna at the Supreme Court of India, then practised trial and appellate litigation at Farasat Law Offices before the Supreme Court and High Courts. Earlier, he worked in the international tax team at Deloitte, New York. He is a member of the Appeal Committee of the Delhi Soccer Association.",
      "He was a Research Associate at the Centre for Policy Research and a Visiting Researcher at the Centre de Sciences Humaines. He is Assisting Counsel to the Supreme Court Legal Services Committee and a special invitee to the Karnataka High Court’s Accessibility Committee. He is also a Visiting Lecturer at Chanakya National Law University, Patna.",
      "At Yale Law School he studied corporate and international tax. He was a Resident Fellow at the Information Society Project and is associated with the Paul Tsai China Center. He served as Editor of the Yale Journal on Regulation and the Yale Law & Policy Review. Through the Lowenstein International Human Rights Clinic, he advised domestic and international civil society organisations. He was also part of the Ludwig Program in Public Sector Leadership and holds the MacMillan Translation Fellowship.",
    ],
    edu: ["LL.M., Yale Law School", "B.A. LL.B. (Hons.), National Law School of India University"],
    email: "pd@emergingcitieslawyers.com",
    linkedin: "https://www.linkedin.com/in/prannv-dhawan-296b79155/",
  },
];

/** The wider team, shown after the co-founders in the same layout. */
export const TEAM: { name: string; photo?: string; role: string; bio: string[]; edu: string[]; email?: string; linkedin?: string }[] = [
  {
    name: "Tara Krishnaswamy",
    linkedin: "https://www.linkedin.com/in/tara-krishnaswamy-8308672/",
    photo: "/img/tara-krishnaswamy.jpg",
    role: "Policy Counsel",
    bio: [
      "Tara advises ECL on policy engagement and its work with governments and the judiciary. She works on democracy, federalism and public policy, and co-founded Political Shakti, a non-partisan collective that presses for more women MLAs and MPs. Earlier, she was Director of Software Development, Asia Pacific, at Oracle. Political Shakti's Selfless Selfie campaign for the Bihar elections won a Cannes Lions Gold and two Silvers in 2022.",
      "She has presented to two Rajya Sabha Standing Committees and to the Justice Verma Committee on rape law reform. She was a special invitee to the 15th Finance Commission workshop on fiscal federalism. As co-founder of Citizens for Bengaluru, she worked with the Karnataka government on suburban rail and bus lanes, and with the BBMP on ward committees. For 12 years she has advised election campaigns, from city wards to national races.",
      "Before Oracle, Tara held regional and engineering leadership roles at Sun Microsystems and Hewlett-Packard. She holds US patents and a President's Award. She writes for the Times of India, Hindustan Times, Mint and Deccan Herald, and contributed to Penguin's Her Right to Equality.",
    ],
    edu: ["M.S., Computer Science, University of South Carolina", "Certificate in Public Policy Analysis, London School of Economics and Political Science"],
  },
  {
    name: "Divya Kumar Garg",
    linkedin: "https://www.linkedin.com/in/divya-kumar-garg-57662410a/",
    photo: "/img/divya-kumar-garg.jpg",
    role: "Strategic Advisor",
    bio: [
      "Divya advises ECL on its strategic partnerships. He leads growth and strategy at Rodha, which aims to bridge costly private schooling and India's public institutions after school. Before that, Divya worked at McKinsey & Company in Gurugram. A lawyer turned business executive, he earned his MBA at IIM Ahmedabad.",
      "Divya interned at S&R Associates, which made him a pre-placement offer, and spent two years teaching and consulting at Unacademy.",
    ],
    edu: ["MBA, Indian Institute of Management Ahmedabad", "B.A. LL.B. (Hons.), National Law School of India University"],
  },
  {
    name: "Vikram Aditya Narayan",
    photo: "/img/vikram-aditya-narayan.jpg",
    role: "Of Counsel",
    bio: [
      "Vikram is an Advocate-on-Record at the Supreme Court of India. He has run an independent practice since 2017 across constitutional, civil, commercial, insolvency, tax and regulatory litigation.",
      "He trained in the chambers of Senior Advocate Raju Ramachandran and of Sachin Datta, before Justice Datta became a judge of the Delhi High Court. The Supreme Court of India has cited his scholarship on numerous occasions.",
    ],
    edu: ["B.A. LL.B., National Law Institute University, Bhopal", "LL.M., University College London", "PhD, Humboldt University of Berlin"],
  },
  {
    name: "Amit Agrawal",
    photo: "/img/amit-agrawal.jpg",
    role: "Of Counsel",
    bio: [
      "Amit leads ECL's Raipur office. An advocate practising in Raipur and Delhi, he handles commercial disputes and advises businesses across Chhattisgarh on contracts, compliance, arbitration and real estate. Earlier, he was an Associate at Cyril Amarchand Mangaldas in Bengaluru.",
      "At Cyril Amarchand Mangaldas, he worked on M&A and private equity deals, property transactions and commercial litigation. He ran due diligence, drafted share purchase agreements and schemes of amalgamation, and advised on stamp duty and registration.",
    ],
    edu: ["B.Sc. LL.B. (Hons.), Gujarat National Law University, Gandhinagar"],
  },
  {
    name: "Aman Naqvi",
    linkedin: "https://www.linkedin.com/in/amannaqvi2704/",
    photo: "/img/aman-naqvi.jpg",
    role: "Of Counsel",
    bio: [
      "Aman leads ECL's presence in Delhi and Prayagraj. A litigator, he handles commercial and infrastructure disputes, land and corporate litigation, insolvency, constitutional law and criminal matters. His work runs from the Supreme Court and High Courts to specialised tribunals.",
      "For businesses and infrastructure companies, he acts on contract and project claims, land and property rights, cases against public authorities and challenges tied to arbitration. He also handles corporate disputes, including before the National Company Law Tribunal.",
      "In public law, he has represented people and communities facing demolition, displacement, loss of livelihood and arbitrary state action. This work rests on constitutional protections, due process and civil liberties. In criminal matters, he works on serious charges under special statutes, personal liberty and constitutional remedies.",
      "He was an Associate in the chambers of Shadan Farasat and Warisha Farasat, Senior Advocates. Before that, he spent three years as an Advocate at Farasat Law Offices.",
    ],
    edu: ["B.A. LL.B., Chanakya National Law University, Patna"],
  },
  {
    name: "Vandana Bansal",
    photo: "/img/vandana-bansal.jpg",
    role: "Of Counsel",
    bio: [
      "Vandana advises ECL on its work with in-house legal teams. An advocate practising in Raipur and Delhi, she handles insolvency, corporate and commercial matters. Before going into practice, she spent four years as In-House Counsel at Tech Mahindra.",
      "Published work covers the Insolvency and Bankruptcy Code, including the rights of dissenting financial creditors. Her LL.M. thesis examined corporate rescue and the real estate sector.",
    ],
    edu: ["LL.M., National Law University, Delhi", "B.A. LL.B., Amity University"],
  },
  {
    name: "Muskan Nagpal",
    photo: "/img/muskan-nagpal.jpg",
    role: "Of Counsel",
    bio: [
      "Muskan is an advocate practising before the Supreme Court of India, the Delhi High Court and courts in Punjab. She handles civil and commercial litigation, banking and financial disputes, regulatory matters and service law.",
      "Earlier, she worked on civil and banking disputes before courts in Ludhiana and Chandigarh.",
    ],
    edu: ["B.A. LL.B., Amity Law School, Delhi (Guru Gobind Singh Indraprastha University)"],
  },
];

export const OFFICES = [
  {
    city: "Delhi",
    address: "161, S Block, GK-2, Delhi 110048",
  },
  {
    city: "Bangalore",
    address: "1st Floor, The Horizon, Richmond Town, Bangalore, 560025",
  },
  {
    city: "Ludhiana",
    address: "South City, Ayali Khurd, Ludhiana, Punjab 142027",
  },
  {
    city: "Raipur",
    address: "1st Floor, G8, ATM Chowk, Avanti Vihar, Sector 1, Shankar Nagar, Raipur, Chhattisgarh 492001",
  },
] as const;

export const OFFICE = OFFICES[0].address;

/** Who the firm acts for, as the About section lists them. */
export const CLIENTS = [
  "Start-ups",
  "AI and technology companies",
  "SMEs",
  "Family businesses",
  "Funds",
  "Foreign companies entering India",
  "International organisations",
  "Individuals",
];
