/**
 * Every fact on the site comes from this file. Figures were copied from each programme's page on
 * amityonline.com on VERIFIED_ON. Confirm them with Amity (partner portal rate card) before launch,
 * then update VERIFIED_ON. Never type a fee anywhere else in the code.
 */

export const VERIFIED_ON = "2026-12-11";
export const UNIVERSITY = "Amity University Online";
export const OFFICIAL_SITE = "https://amityonline.com";

export type Level = "UG" | "PG";

export type Plan = {
  id: "one-time" | "annual" | "emi" | "semester";
  label: string;
  instalment: number;
  per: string;
  effectiveTotal: number;
  note: string;
};

export type Programme = {
  slug: string;
  short: string;
  /** Shorter label for page titles, where the short name is long. */
  abbr?: string;
  name: string;
  level: Level;
  family: "Management" | "Computing" | "Commerce" | "Arts and media" | "Science" | "Policy";
  years: number;
  /** One line on who it suits; positioning, not a claim. */
  forWhom: string;
  /** Short card headline; describes the subject, never an outcome or a promise. */
  hook: string;
  /** Two-sentence summary for the programme page; facts only. */
  summary: string;
  listPrice: number;
  oneTime: number;
  annual: { instalment: number; effective: number };
  semester: number;
  emi: { months: number; instalment: number; effective: number };
  eligibility: string;
  eligibilityNote?: string;
  specialisations?: string[];
  officialUrl: string;
  /** Programmes a student of this one often compares or progresses to. */
  related: string[];
};

const p = (x: Programme) => x;

export const programmes: Programme[] = [
  p({
    slug: "online-mba",
    short: "MBA",
    name: "Master of Business Administration",
    level: "PG",
    family: "Management",
    years: 2,
    forWhom: "Graduates and working professionals moving into management.",
    hook: "Step into management, studying online",
    summary: "A two-year online MBA with 15 specialisations plus career pathways, from Business Analytics to Hospital and Healthcare Management. Live and recorded classes let you keep your job while you study.",
    listPrice: 225000,
    oneTime: 207000,
    annual: { instalment: 106880, effective: 213750 },
    semester: 56300,
    emi: { months: 24, instalment: 8906, effective: 213750 },
    eligibility: "Graduation in any discipline with at least 40% marks.",
    eligibilityNote: "Below 40%, Amity asks you to pass an admission test first.",
    specialisations: [
      "General Management", "Human Resource Management", "Marketing and Sales Management", "Finance and Accounting Management",
      "Business Analytics", "Data Science", "Digital Marketing Management", "International Business Management",
      "International Finance", "Information Technology Management", "Hospital and Healthcare Management",
      "Production and Operations Management", "Retail Management", "Entrepreneurship and Leadership Management",
      "Construction Project Management", "Dual Specialisation", "PMI Certification Pathway", "Career Restart Pathway",
    ],
    officialUrl: "https://amityonline.com/master-of-business-administration-online",
    related: ["online-bba", "online-mcom-financial-management", "online-msc-data-science"],
  }),
  p({
    slug: "online-mca",
    short: "MCA",
    name: "Master of Computer Applications",
    level: "PG",
    family: "Computing",
    years: 2,
    forWhom: "Graduates who want a postgraduate degree in software and computing.",
    hook: "Go deeper into software and computing",
    summary: "A two-year online MCA with six specialisations, including Cybersecurity, Blockchain and Machine Learning and AI. Amity builds some of them with Paytm, TCS iON and HCLTech.",
    listPrice: 199000,
    oneTime: 183080,
    annual: { instalment: 94530, effective: 189050 },
    semester: 49800,
    emi: { months: 24, instalment: 7877, effective: 189050 },
    eligibility: "A bachelor's degree, BCA or equivalent preferred, or a BSc, BCom or BA with Mathematics at 10+2 level.",
    eligibilityNote: "Without Mathematics at 10+2 or in graduation, Amity sets an extra requirement; your counsellor confirms it for you.",
    specialisations: ["Cybersecurity", "Software Engineering", "Blockchain", "Machine Learning and Artificial Intelligence", "FinTech and AI (with Paytm)", "Project Management"],
    officialUrl: "https://amityonline.com/master-of-computer-applications-online",
    related: ["online-bca", "online-msc-data-science", "online-mba"],
  }),
  p({
    slug: "online-msc-data-science",
    short: "M.Sc. Data Science",
    abbr: "M.Sc. Data Science",
    name: "Master of Science in Data Science",
    level: "PG",
    family: "Science",
    years: 2,
    forWhom: "Science graduates who want to work with data, statistics and machine learning.",
    hook: "Learn to work with data and machine learning",
    summary: "A two-year online M.Sc. in Data Science, open to graduates of any science discipline.",
    listPrice: 275000,
    oneTime: 253000,
    annual: { instalment: 130630, effective: 261260 },
    semester: 68800,
    emi: { months: 24, instalment: 10885, effective: 261260 },
    eligibility: "A bachelor's degree in any science discipline.",
    officialUrl: "https://amityonline.com/msc-in-data-science",
    related: ["online-mca", "online-mba", "online-bca"],
  }),
  p({
    slug: "online-mcom-financial-management",
    short: "M.Com Financial Management",
    abbr: "M.Com",
    name: "Master of Commerce in Financial Management",
    level: "PG",
    family: "Commerce",
    years: 2,
    forWhom: "Commerce and other graduates heading for finance and accounting roles.",
    hook: "Build depth in finance and accounting",
    summary: "A two-year online M.Com focused on financial management, open to graduates of any discipline.",
    listPrice: 150000,
    oneTime: 138000,
    annual: { instalment: 71250, effective: 142500 },
    semester: 37500,
    emi: { months: 24, instalment: 5938, effective: 142500 },
    eligibility: "Graduation in any discipline. Diplomas are not accepted.",
    officialUrl: "https://amityonline.com/master-of-commerce-financial-management-online",
    related: ["online-bcom", "online-mba", "online-bcom-honours"],
  }),
  p({
    slug: "online-ma-journalism-mass-communication",
    short: "MA Journalism and Mass Communication",
    abbr: "MA JMC",
    name: "Master of Arts in Journalism and Mass Communication",
    level: "PG",
    family: "Arts and media",
    years: 2,
    forWhom: "Graduates aiming for journalism, content, PR and media careers.",
    hook: "Study journalism, media and PR",
    summary: "A two-year online MA in Journalism and Mass Communication, open to graduates of any discipline.",
    listPrice: 190000,
    oneTime: 174800,
    annual: { instalment: 90250, effective: 180500 },
    semester: 47500,
    emi: { months: 24, instalment: 7521, effective: 180500 },
    eligibility: "Graduation in any discipline with at least 40% marks.",
    eligibilityNote: "Below 40%, Amity asks you to pass an admission test first.",
    officialUrl: "https://amityonline.com/master-of-arts-journalism-and-mass-communication-online",
    related: ["online-ba-journalism-mass-communication", "online-ma-public-policy", "online-mba"],
  }),
  p({
    slug: "online-ma-public-policy",
    short: "MA Public Policy",
    name: "Master of Arts in Public Policy",
    level: "PG",
    family: "Policy",
    years: 2,
    forWhom: "Graduates interested in government, development and policy work.",
    hook: "Learn how public policy is made",
    summary: "A two-year online MA in Public Policy, open to graduates of any discipline.",
    listPrice: 150000,
    oneTime: 138000,
    annual: { instalment: 71250, effective: 142500 },
    semester: 37500,
    emi: { months: 24, instalment: 5938, effective: 142500 },
    eligibility: "Graduation in any discipline. Diplomas are not accepted.",
    officialUrl: "https://amityonline.com/ma-public-policy",
    related: ["online-ma-journalism-mass-communication", "online-ba", "online-mba"],
  }),
  p({
    slug: "online-bba",
    short: "BBA",
    name: "Bachelor of Business Administration",
    level: "UG",
    family: "Management",
    years: 3,
    forWhom: "Students after 12th who want a business degree they can study from home.",
    hook: "Start your business degree after 12th",
    summary: "A three-year online BBA you can start straight after 12th. It is the natural first step towards an MBA.",
    listPrice: 199000,
    oneTime: 175120,
    annual: { instalment: 63020, effective: 189050 },
    semester: 33200,
    emi: { months: 24, instalment: 7877, effective: 189050 },
    eligibility: "10th and 12th pass, completing 12 years of formal schooling.",
    officialUrl: "https://amityonline.com/bachelor-of-business-administration-online",
    related: ["online-mba", "online-bcom", "online-bca"],
  }),
  p({
    slug: "online-bca",
    short: "BCA",
    name: "Bachelor of Computer Applications",
    level: "UG",
    family: "Computing",
    years: 3,
    forWhom: "Students after 12th who want to start a career in software and IT.",
    hook: "Start your tech degree after 12th",
    summary: "A three-year online BCA you can start straight after 12th. It is the natural first step towards an MCA.",
    listPrice: 175000,
    oneTime: 154000,
    annual: { instalment: 55420, effective: 166250 },
    semester: 29200,
    emi: { months: 24, instalment: 6927, effective: 166250 },
    eligibility: "10th and 12th pass, completing 12 years of formal schooling.",
    officialUrl: "https://amityonline.com/bachelor-of-computer-applications-online",
    related: ["online-mca", "online-bba", "online-msc-data-science"],
  }),
  p({
    slug: "online-bcom",
    short: "B.Com",
    name: "Bachelor of Commerce",
    level: "UG",
    family: "Commerce",
    years: 3,
    forWhom: "Students after 12th heading for accounting, banking and finance.",
    hook: "Learn accounts, tax and commerce",
    summary: "A three-year online B.Com you can start straight after 12th. With the BA, it has the lowest fee of Amity's online degrees.",
    listPrice: 115000,
    oneTime: 101200,
    annual: { instalment: 36420, effective: 109260 },
    semester: 19200,
    emi: { months: 24, instalment: 4552, effective: 109260 },
    eligibility: "10th and 12th pass, completing 12 years of formal schooling.",
    officialUrl: "https://amityonline.com/bachelor-of-commerce-online",
    related: ["online-bcom-honours", "online-mcom-financial-management", "online-bba"],
  }),
  p({
    slug: "online-bcom-honours",
    short: "B.Com (Honours)",
    name: "Bachelor of Commerce (Honours)",
    level: "UG",
    family: "Commerce",
    years: 3,
    forWhom: "Strong commerce students who want a deeper honours degree.",
    hook: "Commerce, studied in more depth",
    summary: "A three-year online B.Com Honours for students who scored 55% or more in 12th.",
    listPrice: 175000,
    oneTime: 154000,
    annual: { instalment: 55420, effective: 166260 },
    semester: 29200,
    emi: { months: 24, instalment: 6927, effective: 166260 },
    eligibility: "10+2 with at least 55% marks.",
    officialUrl: "https://amityonline.com/bachelor-of-commerce-honours",
    related: ["online-bcom", "online-mcom-financial-management", "online-bba"],
  }),
  p({
    slug: "online-ba",
    short: "BA",
    name: "Bachelor of Arts",
    level: "UG",
    family: "Arts and media",
    years: 3,
    forWhom: "Students after 12th who want a flexible arts degree.",
    hook: "A flexible arts degree after 12th",
    summary: "A three-year online BA you can start straight after 12th. With the B.Com, it has the lowest fee of Amity's online degrees.",
    listPrice: 115000,
    oneTime: 101200,
    annual: { instalment: 36420, effective: 109260 },
    semester: 19200,
    emi: { months: 24, instalment: 4552, effective: 109260 },
    eligibility: "10th and 12th pass, completing 12 years of formal schooling.",
    officialUrl: "https://amityonline.com/bachelor-of-arts-online",
    related: ["online-ba-journalism-mass-communication", "online-ma-public-policy", "online-bcom"],
  }),
  p({
    slug: "online-ba-journalism-mass-communication",
    short: "BA Journalism and Mass Communication",
    abbr: "BA JMC",
    name: "Bachelor of Arts in Journalism and Mass Communication",
    level: "UG",
    family: "Arts and media",
    years: 3,
    forWhom: "Students after 12th who want to work in news, content and media.",
    hook: "Start in news and media after 12th",
    summary: "A three-year online BA in Journalism and Mass Communication that leads into the MA in the same subject.",
    listPrice: 190000,
    oneTime: 167200,
    annual: { instalment: 60170, effective: 180510 },
    semester: 31700,
    emi: { months: 24, instalment: 7521, effective: 180510 },
    eligibility: "10th and 12th pass, completing 12 years of formal schooling.",
    officialUrl: "https://amityonline.com/bachelor-of-arts-journalism-and-mass-communication-online",
    related: ["online-ma-journalism-mass-communication", "online-ba", "online-bba"],
  }),
];

export const bySlug: Record<string, Programme> = Object.fromEntries(programmes.map((x) => [x.slug, x]));

export function plansFor(x: Programme): Plan[] {
  return [
    { id: "one-time", label: "One-time payment", instalment: x.oneTime, per: "once", effectiveTotal: x.oneTime, note: "The lowest total, paid at admission." },
    { id: "annual", label: "Per year", instalment: x.annual.instalment, per: "a year", effectiveTotal: x.annual.effective, note: `${x.years} payments, one at the start of each year.` },
    { id: "emi", label: `${x.emi.months}-month EMI`, instalment: x.emi.instalment, per: "a month", effectiveTotal: x.emi.effective, note: `No-cost EMI at 0% interest, over ${x.emi.months} months.` },
    { id: "semester", label: "Per semester", instalment: x.semester, per: "a semester", effectiveTotal: x.listPrice, note: `${x.years * 2} payments, one at the start of each semester.` },
  ];
}

export const recognition = [
  { name: "UGC-entitled", detail: "Entitled by the University Grants Commission to award online degrees, which Amity states are equivalent to on-campus degrees." },
  { name: "WASC, USA", detail: "Accredited by the Western Association of Schools and Colleges." },
  { name: "WES", detail: "Degrees recognised by World Education Services in Canada and the USA, useful for study or work abroad." },
  { name: "QAA, UK", detail: "Accredited by the UK's Quality Assurance Agency for Higher Education." },
];

/**
 * Claims Amity makes on its own homepage (amityonline.com), read on FACTS_CHECKED_ON.
 * Shown on the site as Amity's statements, with the source. Confirm with Amity before launch.
 */
export const FACTS_CHECKED_ON = "2026-12-11";
export const amityFacts = {
  learners: 250000,
  countries: 150,
  hiringPartners: 450,
  years: 30,
  qsOnlineMba: { rank: 8, region: "Asia-Pacific", edition: "QS Online MBA Rankings 2024" },
  source: "https://amityonline.com",
};

/**
 * Current Amity offer. Confirmed by the Amity partner contact on 11 Dec 2026: "Get 30% Scholarship on First
 * Semester Fee. Admissions Open for Jan'27 Session." No end date was given, so endsAt and endsLabel stay
 * empty and the offer shows without a deadline. If Amity announces a real end date, fill both: every place
 * then shows "ends <date>" and hides the offer automatically after it.
 */
export const offer = {
  headline: "30% scholarship on your first-semester fee",
  session: "Jan '27",
  /** ISO date with time zone, e.g. "2027-01-15T23:59:59+05:30". Empty = no end date announced. */
  endsAt: "",
  /** e.g. "15 Jan". Empty = no end date announced. */
  endsLabel: "",
};

/**
 * Next intake shown on every programme page. Amity's site says "Admissions Open for Upcoming Session" and
 * publishes no last date, so lastDateToApply stays empty until Amity (partner portal) confirms one; the
 * pages then show "Apply by <date>" and hide it automatically once that date has passed.
 */
export const intake = {
  session: "January 2027",
  /** ISO date with time zone, e.g. "2027-01-15T23:59:59+05:30". Empty = not announced. */
  lastDateToApply: "",
  /** Shown with lastDateToApply, e.g. "15 Jan 2027". */
  lastDateLabel: "",
};

export const counsellor = {
  company: "Success Mentorix",
  site: "https://www.successmentorix.com",
  /** Fill before launch: digits with country code, e.g. 919876543210. Buttons stay hidden while empty. */
  phone: "917267919626",
  whatsapp: "",
  hours: "10am to 7pm, Monday to Saturday",
  /** Fill before launch (exactly as on the GST certificate / incorporation papers). Rows stay hidden while empty. */
  legalName: "SUCCESSMENTORIX PRIVATE LIMITED",
  gstin: "09ABSCS8672C1ZO",
  email: "director@successmentorix.com",
  founded: "2022",
  /** Registered office exactly as on the GST certificate (REG-06, GSTIN above). Keep identical everywhere: Google Ads billing, advertiser verification, website. */
  offices: [
    { city: "Unnao", label: "Registered office", address: "12/279, Gandhi Nagar Shuklaganj, Netuwa, Gangaghat, Unnao, Uttar Pradesh 209861" },
    /** From successmentorix.com/contact, checked 13 Dec 2026. Not on the GST record (no additional places of business). */
    { city: "Noida", label: "Noida office", address: "A-84, Office No. S6, 2nd Floor, Sector 4, Noida, Uttar Pradesh" },
  ],
  /** Universities listed on successmentorix.com/about. */
  partnerUniversities: ["Amity University Online", "Manipal University Jaipur", "Sikkim Manipal University", "Uttaranchal University"],
};

export function inr(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}

export function longDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export const AMITY_BASE = "/amity";
/** Public address of an Amity programme page: /amity/mba for slug "online-mba". */
export function amityPath(slug: string): string {
  return `${AMITY_BASE}/${slug.replace(/^online-/, "")}`;
}
// The Amity pages live under /amity on the main site; the old online. subdomain no longer exists.
export const SITE_URL = (process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://www.successmentorix.com").replace(/\/$/, "");

export type EligibilityOption = { label: string; qualification: string; verdict: string; tone: "yes" | "maybe" | "no" };

const FINAL_YEAR = "Your counsellor checks with Amity whether final-year students can join the coming session.";

/** Eligibility questions for the one-tap check. Verdicts restate Amity's published rule; nothing more. */
export function eligibilityOptions(x: Programme): EligibilityOption[] {
  const yes = `You meet Amity's eligibility for the online ${x.short}.`;
  const needsDegree = { label: "I've passed 12th, no degree yet", qualification: "12th pass", verdict: `The ${x.short} needs a graduate degree first. An undergraduate programme is your first step.`, tone: "no" as const };
  const finalYear = { label: "I'm in my final year of graduation", qualification: "In final year of graduation", verdict: FINAL_YEAR, tone: "maybe" as const };

  if (x.level === "UG") {
    if (x.slug === "online-bcom-honours") {
      return [
        { label: "I passed 12th with 55% or more", qualification: "12th pass", verdict: yes, tone: "yes" },
        { label: "I passed 12th with below 55%", qualification: "12th pass", verdict: "Amity asks for 55% in 12th for the Honours degree. The regular online B.Com lists no minimum percentage.", tone: "no" },
        { label: "I'm studying in 12th", qualification: "Studying in 12th", verdict: "You can apply once you pass 12th with 55% or more. Your counsellor tells you which session you can join.", tone: "maybe" },
      ];
    }
    return [
      { label: "I've passed 12th", qualification: "12th pass", verdict: yes, tone: "yes" },
      { label: "I'm studying in 12th", qualification: "Studying in 12th", verdict: "You can apply once you pass 12th. Your counsellor tells you which session you can join.", tone: "maybe" },
      { label: "I already have a degree", qualification: "Already a graduate", verdict: `You meet the eligibility. With a degree, a postgraduate programme may suit you better; ask your counsellor.`, tone: "yes" },
    ];
  }

  if (x.slug === "online-mca") {
    return [
      { label: "I'm a BCA graduate", qualification: "", verdict: yes, tone: "yes" },
      { label: "Graduate, with Maths in 12th or my degree", qualification: "", verdict: yes, tone: "yes" },
      { label: "Graduate, no Maths in 12th or my degree", qualification: "", verdict: x.eligibilityNote ?? FINAL_YEAR, tone: "maybe" },
      needsDegree,
    ];
  }
  if (x.slug === "online-msc-data-science") {
    return [
      { label: "I'm a science graduate", qualification: "", verdict: yes, tone: "yes" },
      { label: "I graduated in another stream", qualification: "", verdict: "Amity asks for a science degree here. The online MBA's Data Science specialisation is open to graduates of any stream.", tone: "no" },
      finalYear,
      needsDegree,
    ];
  }
  if (x.eligibilityNote) {
    return [
      { label: "Graduate with 40% or more", qualification: "Graduate, 40% or more", verdict: yes, tone: "yes" },
      { label: "Graduate with below 40%", qualification: "Graduate, below 40%", verdict: `${x.eligibilityNote} Your counsellor walks you through it.`, tone: "maybe" },
      finalYear,
      needsDegree,
    ];
  }
  return [
    { label: "I have a graduate degree", qualification: "", verdict: yes, tone: "yes" },
    { label: "I have a diploma, not a degree", qualification: "", verdict: "Amity does not accept a diploma for this programme.", tone: "no" },
    finalYear,
    needsDegree,
  ];
}

/** Programme-specific questions for the FAQ and its structured data. Answers come from the facts above. */
/**
 * Splits a programme's list into true specialisations and extra options (dual specialisation and
 * certification/career pathways), which Amity lists together under "Key Specializations".
 */
export function specCounts(x: Programme): { core: number; extras: number } {
  const all = x.specialisations ?? [];
  const extras = all.filter((s) => /pathway|dual/i.test(s)).length;
  return { core: all.length - extras, extras };
}

/** "15 specialisations, plus dual specialisation and career pathways" or "6 specialisations". */
export function specSummary(x: Programme): string {
  const { core, extras } = specCounts(x);
  return extras ? `${core} specialisations, plus dual specialisation and career pathways` : `${core} specialisations`;
}

export function faqsFor(x: Programme): { q: string; a: string }[] {
  return [
    { q: `What is the fee for the Amity Online ${x.short}?`, a: `${inr(x.oneTime)} if you pay once, or ${inr(x.listPrice)} paid per semester. No-cost EMI starts at ${inr(x.emi.instalment)} a month for ${x.emi.months} months, a total of ${inr(x.emi.effective)}. Figures checked on ${longDate(VERIFIED_ON)}.` },
    { q: `Who can apply for the online ${x.short}?`, a: `${x.eligibility}${x.eligibilityNote ? " " + x.eligibilityNote : ""}` },
    { q: `How long is the online ${x.short}?`, a: `${x.years} years, in ${x.years * 2} semesters, studied fully online.` },
    { q: `Is the Amity Online ${x.short} valid?`, a: "Amity University Online is entitled by the UGC to award online degrees, which Amity states are equivalent to on-campus degrees. It is also accredited by WASC (USA) and QAA (UK)." },
    { q: "Does Amity Online help with placements?", a: `Amity offers placement assistance: career coaches, an AI resume builder, mock interviews and job matching with ${amityFacts.hiringPartners}+ hiring partners. It is assistance, not a guaranteed job.` },
    { q: "Do you charge for counselling?", a: "No. Success Mentorix counselling is free, and you pay your programme fee to Amity University Online directly." },
  ];
}
