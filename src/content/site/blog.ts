import type { DegreeKey } from "./index";

/** A block of an article. Fee tables are built from the live programme data, so they never go out of date. */
export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "note"; text: string }
  | { type: "fees"; degrees: DegreeKey[] }
  | { type: "savings" };

export type Post = {
  slug: string;
  title: string;
  desc: string;
  tag: string;
  published: string;
  updated: string;
  minutes: number;
  icon: DegreeKey | "uni" | "elig" | "level";
  lead: string;
  blocks: Block[];
  sources: { title: string; url: string }[];
  related: { href: string; label: string }[];
};

export const posts: Post[] = [
  {
    slug: "online-mba-fees-compared",
    title: "Online MBA fees compared: Amity, MUJ, SMU and Uttaranchal",
    desc: "Total fee, semester fee, EMI and pay-at-once savings for the Online MBA at four UGC-DEB entitled universities, side by side.",
    tag: "Fees",
    published: "2026-12-19",
    updated: "2026-12-19",
    minutes: 4,
    icon: "mba",
    lead: "The same degree can cost almost twice as much at one university as at another. Here is what each of the four universities we compare publishes for its Online MBA.",
    blocks: [
      { type: "h", text: "The fees, side by side" },
      { type: "fees", degrees: ["mba"] },
      { type: "p", text: "The total fee is what you pay over the full two years if you pay semester by semester. Some universities publish a lower figure if you pay the whole fee at once; that saving is shown where the university lists it." },
      { type: "h", text: "What the fee does not tell you" },
      { type: "list", items: [
        "Specialisations can cost more. Amity, for example, lists a higher fee for its dual-specialisation and ACCA-linked MBAs than for the general Online MBA.",
        "Registration and exam fees differ. Check each programme page for the registration fee the university publishes.",
        "EMI is arranged through the university's loan partners. The rate and tenure are set by the lender, not by us.",
      ] },
      { type: "h", text: "How to choose between them" },
      { type: "p", text: "Fee is one input. The NAAC grade, the specialisations each university runs, the exam format and how the live classes fit your working hours matter as much. If two universities fit equally well, the lower fee is a reasonable tie-breaker." },
      { type: "note", text: "Fees change between sessions. Always confirm the fee on the university's own website before you pay." },
    ],
    sources: [],
    related: [{ href: "/courses/mba-online", label: "Online MBA: every university compared" }, { href: "/college-predictor", label: "Find your fit in 4 questions" }],
  },
  {
    slug: "how-to-check-ugc-deb-entitled-university",
    title: "How to check if an online university is UGC-DEB entitled",
    desc: "A five-minute check on the UGC Distance Education Bureau website before you pay for an online degree.",
    tag: "Approvals",
    published: "2026-12-19",
    updated: "2026-12-19",
    minutes: 5,
    icon: "elig",
    lead: "An online degree is only as good as the approval behind it. The University Grants Commission's Distance Education Bureau (UGC-DEB) publishes which institutions may offer online programmes, session by session. Here is how to check it yourself.",
    blocks: [
      { type: "h", text: "Why the check matters" },
      { type: "p", text: "Under the UGC (Open and Distance Learning Programmes and Online Programmes) Regulations, 2020, online degrees are treated as equivalent to conventional degrees only when they come from institutions recognised under those regulations. A degree from an institution that is not on the list does not get that protection, however it is advertised." },
      { type: "h", text: "The check, step by step" },
      { type: "list", ordered: true, items: [
        "Go to the UGC-DEB website, deb.ugc.ac.in. Type the address yourself rather than following a link in an advert.",
        "Find the list of higher educational institutions entitled to offer online programmes for the academic session you plan to join. UGC publishes a list for each session.",
        "Search the list for the university's exact name. Watch for similar names: a university's online wing and a different university can sound alike.",
        "Check that the programme itself is listed, not just the university. Entitlement is given programme by programme.",
        "Note the session. An entitlement for one session does not automatically carry over to the next, so check the list for the session you will join.",
      ] },
      { type: "h", text: "Other signs to look at" },
      { type: "list", items: [
        "The NAAC grade, from the National Assessment and Accreditation Council. Entitled universities must meet NAAC or NIRF requirements.",
        "Who runs the programme. UGC rules say entitled institutions must not offer online programmes through a franchise arrangement, so the degree should be awarded and run by the university itself.",
        "Where you pay. Pay the university directly, through its official admission portal.",
      ] },
      { type: "note", text: "Success Mentorix is an independent counselling company, not a university or regulator. Check the UGC-DEB list yourself before you pay, for any university, including those on our site." },
    ],
    sources: [
      { title: "UGC (Open and Distance Learning Programmes and Online Programmes) Regulations, 2020", url: "https://deb.ugc.ac.in/Uploads/20200906.pdf" },
      { title: "UGC Distance Education Bureau", url: "https://deb.ugc.ac.in" },
    ],
    related: [{ href: "/universities", label: "The 4 universities we compare" }, { href: "/blogs/are-online-degrees-valid-in-india", label: "Are online degrees valid in India?" }],
  },
  {
    slug: "are-online-degrees-valid-in-india",
    title: "Are online degrees valid in India? What UGC rules say",
    desc: "What Regulation 22 of the UGC 2020 regulations says about online degrees, and what to check before you rely on one for a job or exam.",
    tag: "Approvals",
    published: "2026-12-19",
    updated: "2026-12-19",
    minutes: 4,
    icon: "uni",
    lead: "The short answer: an online degree from a UGC-recognised institution is treated as equivalent to the same degree earned on campus. The details are worth knowing before you enrol.",
    blocks: [
      { type: "h", text: "What the rule says" },
      { type: "p", text: "Regulation 22 of the UGC (Open and Distance Learning Programmes and Online Programmes) Regulations, 2020 covers equivalence. Undergraduate and postgraduate degrees, and postgraduate diplomas, awarded through online mode by institutions recognised under these regulations are to be treated as equivalent to the corresponding degrees offered through conventional mode. The degrees must conform to UGC's notification on Specification of Degrees, 2014." },
      { type: "p", text: "The Ministry of Education has quoted this regulation in Parliament, and UGC restated it in a public notice in September 2022." },
      { type: "h", text: "What it means for you" },
      { type: "list", items: [
        "The equivalence applies only if the university was recognised to offer that online programme for your session. Check the UGC-DEB list first.",
        "For a government job or a competitive exam, read the eligibility in that recruitment notice. It sets the qualification it accepts.",
        "Private employers make their own hiring decisions. A recognised degree removes a reason to reject it, but it is not a job guarantee.",
        "For study or work abroad, a credential evaluation (such as WES) may be needed. Some universities publish WES recognition for their programmes.",
      ] },
      { type: "note", text: "This is general information, not legal advice. When a specific job or exam is in question, its official notification is the final word." },
    ],
    sources: [
      { title: "UGC (ODL and Online Programmes) Regulations, 2020, Regulation 22", url: "https://deb.ugc.ac.in/Uploads/20200906.pdf" },
      { title: "Lok Sabha answer on equivalence of online degrees (eparlib)", url: "https://eparlib.nic.in/bitstream/123456789/1468518/1/AU1996.pdf" },
    ],
    related: [{ href: "/blogs/how-to-check-ugc-deb-entitled-university", label: "How to check UGC-DEB entitlement" }, { href: "/career-counselling", label: "Talk to a counsellor, free" }],
  },
  {
    slug: "pay-at-once-vs-emi",
    title: "Pay at once, per semester or EMI: which fee plan costs least?",
    desc: "How the payment plans for online degrees compare, with the pay-at-once savings each university publishes.",
    tag: "Fees",
    published: "2026-12-19",
    updated: "2026-12-19",
    minutes: 4,
    icon: "bcom",
    lead: "Most online universities let you pay per semester, per year or all at once, and many offer EMI through a loan partner. The plan you choose can change what you pay in total.",
    blocks: [
      { type: "h", text: "The usual plans" },
      { type: "list", items: [
        "Per semester: the published semester fee, paid before each semester. The sum is the programme's total fee.",
        "Per year: some universities publish an annual fee for those who prefer two payments a year.",
        "Pay at once: some universities publish a lower total when you pay the full programme fee upfront.",
        "EMI: monthly instalments through the university's lending partner. A no-cost EMI adds nothing; an EMI with interest adds to the total.",
      ] },
      { type: "h", text: "Where paying at once saves money" },
      { type: "p", text: "These are the programmes on our site where the university publishes a lower pay-at-once total, largest saving first." },
      { type: "savings" },
      { type: "h", text: "Which plan suits you" },
      { type: "p", text: "Paying at once saves the most but needs the full amount upfront. Semester payments spread the cost with no extra charge. EMI helps monthly cash flow; ask whether it is no-cost or carries interest, and what processing fee applies, before you sign." },
      { type: "note", text: "Savings are as published by each university. Plans and offers change by session, so confirm on the university's website before you pay." },
    ],
    sources: [],
    related: [{ href: "/roi-calculator", label: "ROI calculator" }, { href: "/scholarship", label: "Current university scholarships" }],
  },
  {
    slug: "online-degree-after-12th",
    title: "Online degree after 12th: BBA, BCA, B.Com or BA?",
    desc: "Who each online bachelor's degree suits, how long it takes and what it costs at UGC-DEB entitled universities.",
    tag: "Choosing a course",
    published: "2026-12-19",
    updated: "2026-12-19",
    minutes: 5,
    icon: "bba",
    lead: "Four online bachelor's degrees cover most goals after 12th. Each takes three years and can be studied alongside work or exam preparation.",
    blocks: [
      { type: "h", text: "Which degree fits which goal" },
      { type: "list", items: [
        "BBA: for students heading into business, sales, marketing or running a family business.",
        "BCA: for students who want to build software or work in IT.",
        "B.Com: for accounts, banking, tax and finance roles.",
        "BA: the most flexible choice, often picked alongside work or preparation for government exams.",
      ] },
      { type: "h", text: "Fees at the universities we compare" },
      { type: "fees", degrees: ["bba", "bca", "bcom", "ba"] },
      { type: "h", text: "Before you choose" },
      { type: "list", items: [
        "Eligibility is usually 10+2 from a recognised board. Some universities set a minimum percentage; check the programme page.",
        "Classes are a mix of live and recorded sessions, and exams are online and proctored.",
        "If you plan a master's later, an online bachelor's from a UGC-entitled university is a recognised qualification for it.",
      ] },
    ],
    sources: [],
    related: [{ href: "/college-predictor", label: "Find your fit in 4 questions" }, { href: "/courses", label: "All programmes" }],
  },
];

export const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p])) as Record<string, Post>;
