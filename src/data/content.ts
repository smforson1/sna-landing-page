export type IconName =
  | "education"
  | "mentorship"
  | "skills"
  | "leadership"
  | "opportunity"
  | "sustainability"
  | "community"
  | "compass"
  | "camera"
  | "users"
  | "article"
  | "arrow-right"
  | "menu"
  | "close";

export interface NavItem {
  label: string;
  href: string;
}

export interface PathwayStep {
  stepNumber: string;
  stage: string;
  title: string;
  description: string;
  outcome: string;
  icon: IconName;
}

export interface HeroSlide {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProgrammeItem {
  id: string;
  title: string;
  audience: string;
  description: string;
  icon: IconName;
}

export interface OutreachPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  tag: string;
  title: string;
  caption: string;
}

export interface UpcomingHubItem {
  id: "team" | "blog";
  title: string;
  tag: string;
  description: string;
  slotNote: string;
  actionLabel?: string;
  actionHref?: string;
  icon: IconName;
}

export interface VolunteerCommitment {
  number: string;
  title: string;
  description: string;
}

export const siteMeta = {
  organizationName: "SNA Guides Foundation",
  tagline: "Building pathways for brighter futures.",
  locationPlaceholder: "Accra, Ghana", // TODO: replace with real data
  contactEmailPlaceholder: "hello@snaguides.org", // TODO: replace with real data
  primaryCtaLabel: "Get started", // TODO: confirm choice from [Book a session / Join the programme / Get started]
};

/*
 * Named photo slots so you can assign distinct photos from public/outreach_pictures/
 * to each major section as you add more images.
 * Add more entries to `heroSlides` anytime to automatically enable the hero slideshow + dots.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "outreach-classroom-1",
    src: "/outreach_pictures/5783080611626028439_121.jpg",
    width: 1280,
    height: 960,
    alt: "SNA Guides Foundation mentors and smiling students together during a classroom career outreach session.",
  },
];

export const outreachMediaSlots = {
  ctaBackdrop: {
    src: "/outreach_pictures/5783080611626028439_121.jpg", // TODO: swap when additional outreach photos are added
    width: 1280,
    height: 960,
  },
  volunteerBackdrop: {
    src: "/outreach_pictures/5783080611626028439_121.jpg", // TODO: swap when mentor/team photo is added
    width: 1280,
    height: 960,
  },
};

export const navigationContent: {
  items: NavItem[];
  ctaLabel: string;
  ctaHref: string;
} = {
  items: [
    { label: "About", href: "#about" },
    { label: "Programme", href: "#programmes" },
    { label: "Our Work", href: "#our-work" },
    { label: "Team", href: "#team" },
    { label: "Blog", href: "#blog" },
    { label: "Volunteer", href: "#volunteer" },
  ],
  ctaLabel: siteMeta.primaryCtaLabel,
  ctaHref: "#get-started",
};

export const heroContent = {
  eyebrow: "Ghana's JHS 1 – SHS Career & STEM Pathway",
  headlineLead: "Where are you",
  headlineAccent: "headed?",
  subheadline:
    "Consistent support over three years — not one-off workshops. Helping students strengthen academics, gain practical STEM & Green School skills, and transition confidently to SHS.",
  primaryCta: {
    label: "Explore our work",
    href: "#our-work",
  },
  secondaryCta: {
    label: "View programmes",
    href: "#programmes",
  },
  tertiaryCta: {
    label: "Become a volunteer",
    href: "#volunteer",
  },
  audiences: [
    "Students (JHS 1 – SHS)",
    "Parents & Guardians",
    "Schools, Mentors & Sponsors",
  ],
};

export const howItWorksContent = {
  eyebrow: "The Student Journey",
  title: "JHS 1 to SHS: Every year builds on the last",
  subtitle:
    "A three-year investment in young people should produce a three-year record of growth—guiding each student from first curiosity to a clear, realistic SHS pathway.",
  steps: [
    {
      stepNumber: "01",
      stage: "JHS 1",
      title: "Discover",
      description:
        "Uncover interests and natural strengths through introductory STEM, career exposure, foundational academics, and steady study habits.",
      outcome: "Interests, strengths & study foundation",
      icon: "compass",
    },
    {
      stepNumber: "02",
      stage: "JHS 2",
      title: "Build",
      description:
        "Dive into deeper robotics, coding and electronics, green-school sustainability projects, research, teamwork, and entrepreneurship.",
      outcome: "Practical STEM & green-school projects",
      icon: "skills",
    },
    {
      stepNumber: "03",
      stage: "JHS 3",
      title: "Prepare",
      description:
        "Combine targeted BECE preparation with advanced projects, career and SHS guidance, applications planning, and transition support.",
      outcome: "Real portfolio & SHS pathway plan",
      icon: "leadership",
    },
    {
      stepNumber: "04",
      stage: "SHS & Beyond",
      title: "Grow",
      description:
        "Step into senior high school with stronger Maths, Science, English, and digital literacy—backed by mentors and a clear sense of direction.",
      outcome: "Confidence, readiness & continued growth",
      icon: "opportunity",
    },
  ] satisfies PathwayStep[],
  continuityNote:
    "Throughout all three years: mentorship · parent engagement · progress tracking · educational outings · student leadership.",
};

export const programmesContent = {
  eyebrow: "The Programme at a Glance",
  title: "Six Core Areas, One Journey",
  subtitle:
    "Consistent, structured support across six interconnected areas—giving students real experiences, not just lectures.",
  items: [
    {
      id: "academic-support",
      title: "Academic Support",
      audience: "Diagnosis First",
      description:
        "Structured support in Maths, Science, English, and other identified needs—starting with diagnosis so every student gets targeted help.",
      icon: "education",
    },
    {
      id: "stem-robotics",
      title: "STEM & Robotics",
      audience: "Intro to Advanced",
      description:
        "Hands-on coding, electronics, robotics, CAD/design, AI & IoT, and project-based problem solving built around real-world challenges.",
      icon: "skills",
    },
    {
      id: "green-school",
      title: "Green School",
      audience: "Sustainability",
      description:
        "Practical community and school projects focused on energy, water, waste, climate resilience, agriculture, and environmental care.",
      icon: "sustainability",
    },
    {
      id: "mentorship",
      title: "Mentorship",
      audience: "Consistent Guidance",
      description:
        "Near-peer university mentors, working professionals, and steady adult guidance walking alongside each student throughout their journey.",
      icon: "mentorship",
    },
    {
      id: "career-exposure",
      title: "Career Exposure",
      audience: "Worlds Opened",
      description:
        "Career talks, university laboratory visits, industry tours, and live demonstrations across technical, vocational, and creative pathways.",
      icon: "compass",
    },
    {
      id: "personal-development",
      title: "Personal Development",
      audience: "Practised Daily",
      description:
        "Communication, teamwork, leadership, confidence, study skills, and resilience—practised through projects, showcases, and peer learning.",
      icon: "leadership",
    },
  ] satisfies ProgrammeItem[],
  approachNote:
    "Our approach: consistent, structured support across all six areas—not one-off workshops.",
};

export const ourWorkContent = {
  eyebrow: "Our Work in Action",
  title: "Inside our school outreach",
  subtitle:
    "Real moments from the classroom—guiding young people through honest conversations about passion, pressure, strengths, and purposeful choices.",
  photos: [
    {
      id: "helping-youth-decide-right",
      src: "/outreach_pictures/5783080611626028439_121.jpg",
      width: 1280,
      height: 960,
      alt: "SNA Guides Foundation mentors standing with smiling junior high and senior high school students in front of a classroom whiteboard reading Helping the Youth Decide Right: Passion vs. Pressure.",
      tag: "School Outreach",
      title: "Helping the Youth Decide Right: Passion vs. Pressure",
      caption:
        "Interactive career and decision-making session with students—creating space to talk openly about personal strengths, subject choices, and looking beyond peer or external pressure.",
    },
  ] satisfies OutreachPhoto[],
  moreComingTitle: "More outreach moments on the way",
  moreComingNote:
    "Add additional photos to public/outreach_pictures/ and register them in content.ts to expand this gallery automatically.",
};

export const upcomingHubContent = {
  eyebrow: "Growing With Us",
  title: "Team & Blog",
  subtitle:
    "Ready to spotlight the mentors behind every session and share practical guidance stories as team profiles and articles are added.",
  items: [
    {
      id: "team",
      title: "Team & Volunteers",
      tag: "Team folder ready",
      description:
        "Program coordinators, near-peer university mentors, and STEM & academic volunteers holding clear, safeguarded roles around every student.",
      slotNote: "TODO: Add member photos and names into public/team/ to display profiles.",
      actionLabel: "Volunteer to join the team",
      actionHref: "#volunteer",
      icon: "users",
    },
    {
      id: "blog",
      title: "Stories, Evidence & Blog",
      tag: "Coming soon",
      description:
        "Reflections from annual 'My Future Day' events, student project spotlights, and practical SHS selection and study guides for families.",
      slotNote: "TODO: Replace with real published articles and student stories.",
      icon: "article",
    },
  ] satisfies UpcomingHubItem[],
};

export const ctaContent = {
  eyebrow: "The Real Goal",
  title: "Not simply to help students pass BECE — to help each student see what they can become.",
  subtitle:
    "Whether you are a student or parent looking to join, a mentor ready to commit your time, or a partner sponsoring student learning kits, STEM equipment, or educational outings—let us build this pathway together.",
  primaryAction: {
    label: siteMeta.primaryCtaLabel,
    href: `mailto:${siteMeta.contactEmailPlaceholder}`, // TODO: replace with real booking/form route
  },
  secondaryAction: {
    label: "Become a volunteer",
    href: "#volunteer",
  },
};

export const volunteerContent = {
  backLabel: "Back to home",
  eyebrow: "Volunteer & Join the Team",
  title: "Help students build their pathway",
  subtitle:
    "We welcome university students, working professionals, educators, and STEM specialists ready to take on a clear, meaningful role alongside JHS and SHS learners.",
  promiseTitle: "What We Ask of Volunteers",
  promiseSubtitle:
    "Every volunteer holds a defined role—not vague 'help out' tasks—so students experience steady guidance they can count on.",
  commitments: [
    {
      number: "1",
      title: "Commit for a defined period",
      description:
        "For example, 2 sessions per month for an academic year — or a clearly agreed mentorship period.",
    },
    {
      number: "2",
      title: "Communicate early",
      description:
        "Let us know when you cannot attend so the programme keeps continuity for the students.",
    },
    {
      number: "3",
      title: "Hold a clear role",
      description:
        "Academic, STEM, career, project, or student mentorship — never 'just help'.",
    },
    {
      number: "4",
      title: "Follow safeguarding",
      description:
        "Uphold professionalism, confidentiality, and child-protection expectations at all times.",
    },
    {
      number: "5",
      title: "Contribute to progress notes",
      description:
        "Help track student growth and flag learners who need extra support.",
    },
  ] satisfies VolunteerCommitment[],
  inReturnNote:
    "In return: orientation, practical training, certificates, recognition, and — where appropriate — documented recommendation letters.",
  form: {
    heading: "Volunteer Application",
    subheading: "Fields marked with * are required.",
    backgrounds: [
      "University Student / Near-Peer Mentor",
      "Working Professional",
      "Educator / Guidance Teacher",
      "STEM / Tech Specialist",
      "Trades / Creative / Entrepreneur",
      "Other",
    ],
    roles: [
      "Academic Support (Maths, Science, English)",
      "STEM & Robotics Instructor (Coding, Electronics, AI/IoT, CAD)",
      "Green School / Sustainability Lead",
      "Career & Near-Peer Mentor",
      "Personal Development & Leadership Coach",
      "Program Operations & Safeguarding Support",
    ],
    commitments: [
      "2 sessions per month (Academic Year)",
      "Weekly or bi-weekly cohort sessions",
      "Agreed mentorship period (1 term+)",
      "Career Exposure Day / Guest Speaker",
    ],
    modes: [
      { value: "in-person", label: "In-person (partner schools)" },
      { value: "online", label: "Online / Virtual mentoring" },
      { value: "hybrid", label: "Hybrid (in-person + virtual)" },
    ],
    safeguardingLabel:
      "I agree to follow SNA Guides Foundation's professionalism, confidentiality, and child-protection / safeguarding expectations at all times.",
    continuityLabel:
      "I understand that consistent participation and early communication are essential for student continuity.",
    submitLabel: "Submit volunteer application",
    emailFallbackLabel: "Send via email app",
    resetLabel: "Submit another application",
    successTitle: "Application ready — thank you for stepping up",
    successBody:
      "We have prepared your volunteer summary below. Next step: a brief orientation and safeguarding check-in with our coordinator team.",
  },
};

export const footerContent = {
  summary:
    "Helping junior high and senior high school students in Ghana strengthen their foundations, gain practical STEM skills, and build brighter futures.",
  exploreHeading: "Explore",
  connectHeading: "Connect",
  socialLinks: [
    // TODO: replace with real social URLs
    { label: "Instagram (Coming soon)", href: "#contact" },
    { label: "LinkedIn (Coming soon)", href: "#contact" },
    { label: "YouTube (Coming soon)", href: "#contact" },
  ],
  copyrightSuffix: "SNA Guides Foundation. All rights reserved.",
};
