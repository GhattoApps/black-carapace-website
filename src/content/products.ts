export const brandMessage = "Personal safety. Professional security. One connected platform.";

export const products = {
  personal: {
    name: "Black Carapace",
    label: "Personal Safety",
    path: "/personal-safety",
    headline: "Make a safety plan with the people you trust.",
    description: "A free personal safety app in development for individuals, families, property owners and estate residents in Nigeria. No estate membership is required to register when registration opens.",
    features: [
      ["Personal SOS and trusted contacts", "Choose who you want to reach in an emergency and share your location with your consent."],
      ["Safety check-in timers", "Set a check-in for a journey or an appointment and plan what your contacts should do if you miss it."],
      ["Estate discovery and membership", "Find participating estates, request membership or accept an invitation. The estate approves access."],
      ["Reports and estate assistance", "Approved residents can access privacy-protected estate reports and request help from eligible estate security teams."],
    ],
    cta: "Request personal early access",
    intent: "/contact?interest=personal",
    image: "/brand/personal-social.png",
  },
  pro: {
    name: "Black Carapace Pro",
    label: "Professional Security",
    path: "/professional-security",
    headline: "Give every security shift a clear record.",
    description: "A professional app in development for Guards, Supervisors, security companies, estate managers and authorized property managers, with Web Command for authorized oversight.",
    features: [
      ["Shifts and verified patrols", "Plan shift coverage and intelligent patrol routes with GPS checkpoints and photographic evidence."],
      ["Incidents and emergency coordination", "Help authorized teams review reports, coordinate incidents and respond through eligible estate workflows."],
      ["Estate mapping and appraisals", "Map sites and checkpoints, then review shift records and Guard appraisals within the appropriate workspace."],
      ["Web Command and assisted reviews", "Give Supervisors a web workspace for reviewing activity. Planned AI-assisted reviews support human judgement."],
    ],
    cta: "Make a business enquiry",
    intent: "/contact?interest=business",
    image: "/brand/pro-social.png",
  },
} as const;

export const proPlans = [
  {
    name: "Essentials",
    price: "₦50,000",
    unit: "per month",
    limits: "Up to 10 active Guards · 1 site",
    detail: "For a single site planning shift records, checkpoint checks and routine reporting.",
  },
  {
    name: "Professional",
    price: "₦100,000",
    unit: "per month",
    limits: "Up to 25 active Guards · Up to 3 sites",
    detail: "For teams coordinating coverage across multiple gates or estates.",
  },
  {
    name: "Security Company",
    price: "₦3,500",
    unit: "per active Guard per month",
    limits: "Minimum 30 active Guards · Unlimited client sites",
    detail: "For security providers overseeing multiple client estates.",
  },
] as const;

export const productFaqs = [
  {
    question: "Do I have to live in an estate to use Black Carapace?",
    answer: "No. The free app is designed to serve individuals and families independently. If you later join a participating estate, approved membership can unlock eligible estate options.",
  },
  {
    question: "Does a personal SOS guarantee a response?",
    answer: "No. SOS is intended to help notify your chosen contacts and, where eligible, an authorized estate security team. A response depends on availability and connectivity. In an emergency, use the appropriate local emergency services.",
  },
  {
    question: "Can I download either application today?",
    answer: "Neither app has a verified public release. You can request early access or make a business enquiry while development and pilot preparation continue.",
  },
  {
    question: "Do residents need a professional subscription?",
    answer: "No. Black Carapace is designed as a free app for personal safety. The indicative Black Carapace Pro plans are for professional teams.",
  },
] as const;
