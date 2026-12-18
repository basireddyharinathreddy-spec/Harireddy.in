export type IconName =
  | "compass"
  | "graduationCap"
  | "bookOpen"
  | "users"
  | "sparkles"
  | "shieldCheck"
  | "target"
  | "lightbulb"
  | "award"
  | "heartHandshake"
  | "mapPin"
  | "fileCheck";

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: IconName;
  image: string;
  imageAlt: string;
  benefits: string[];
  deliverablesNote: string;
  isPlaceholder?: boolean;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface FeaturedInfoItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface VerifiedStat {
  id: string;
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  verifiedSource: string;
}

export interface SocialLink {
  platform: "LinkedIn" | "Instagram" | "Facebook" | "YouTube";
  label: string;
  href: string;
  isConfigured: boolean;
}

/**
 * ============================================================================
 * MYRA EDUCATIONAL SERVICES — CENTRALIZED EDITABLE CONTENT CONFIGURATION
 * ============================================================================
 * Update navigation labels, copy, service placeholders, FAQs, and contact info
 * here when final business details are confirmed.
 */
export const siteConfig = {
  brand: {
    name: "MYRA Educational Services",
    shortName: "MYRA",
    tagline: "Empowering Education. Inspiring Futures.",
    copyrightYear: 2026,
  },

  seo: {
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.myraedu.in",
    defaultTitle:
      "MYRA Educational Services | Empowering Education. Inspiring Futures.",
    defaultDescription:
      "Discover a better approach to educational opportunities with MYRA Educational Services.",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About MYRA", href: "/about" },
    { label: "Explore Colleges", href: "/colleges" },
    { label: "Find Courses", href: "/courses" },
    { label: "Compare Colleges", href: "/compare" },
    { label: "Admissions", href: "/admissions" },
    { label: "Contact Us", href: "/contact" },
  ],

  contact: {
    email:
      process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "myrasolutions01@gmail.com",
    emailHref: `mailto:${process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "myrasolutions01@gmail.com"}`,
    emailIsPlaceholder: false,
    phoneDisplay:
      process.env.NEXT_PUBLIC_BUSINESS_PHONE || "8106871482",
    phoneHref: `tel:${(process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+918106871482").replace(/[^\d+]/g, "")}`,
    phoneIsPlaceholder: false,
    whatsappNumberDigits: (
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""
    ).replace(/\D/g, ""),
    whatsappDefaultMessage:
      "Hello MYRA Educational Services! I am interested in your college admission guidance services. I would like to know more about the available colleges, courses, admission process and counselling. Please assist me.",
    officeAddress:
      process.env.NEXT_PUBLIC_OFFICE_ADDRESS ||
      "3/886/1, Myra consultancy, YMR COLONY Bollavaram, Proddatur, Andhra Pradesh 516360",
    addressIsPlaceholder: false,
    officeHours: "Monday – Sunday, 9:00 AM – 6:00 PM",
    googleMapsEmbedUrl:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
      "https://maps.google.com/maps?q=3%2F886%2F1%2C+MYRA+Consultancy%2C+YMR+Colony%2C+Bollavaram%2C+Proddatur%2C+Andhra+Pradesh+516360&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleMapsDirectUrl:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
      "https://www.google.com/maps/search/?api=1&query=3%2F886%2F1%2C+Myra+consultancy%2C+YMR+COLONY+Bollavaram%2C+Proddatur%2C+Andhra+Pradesh+516360",
  },

  socialLinks: [
    {
      platform: "LinkedIn",
      label: "LinkedIn",
      href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "#follow-us",
      isConfigured: Boolean(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    },
    {
      platform: "Instagram",
      label: "Instagram",
      href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "#follow-us",
      isConfigured: Boolean(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    },
    {
      platform: "Facebook",
      label: "Facebook",
      href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "#follow-us",
      isConfigured: Boolean(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK),
    },
    {
      platform: "YouTube",
      label: "YouTube",
      href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "#follow-us",
      isConfigured: Boolean(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE),
    },
  ] satisfies SocialLink[],

  /**
   * Leave empty until MYRA provides verified institutional statistics.
   */
  verifiedStats: [] as VerifiedStat[],

  home: {
    hero: {
      eyebrow: "MYRA Educational Services",
      heading: "Empowering Education. Inspiring Futures.",
      subheading:
        "Discover a better approach to educational opportunities with MYRA Educational Services.",
      primaryCta: { label: "Explore Our Services", href: "/services" },
      secondaryCta: { label: "Contact Us", href: "/contact" },
      image: "/images/hero-campus.jpg",
      imageAlt:
        "Modern international university campus architecture in warm natural light",
      highlights: [
        "Editable Consultation Framework",
        "Student-Centered Perspective",
        "Transparent Advisory Structure",
      ],
    },

    aboutPreview: {
      eyebrow: "About MYRA",
      heading: "Thoughtful Foundations for Educational Clarity",
      intro:
        "[Company Introduction Placeholder] Introduce MYRA Educational Services here—sharing your organization's purpose, student focus, and commitment to quality educational guidance.",
      missionSnippet:
        "[Our Mission Placeholder] Define MYRA's confirmed mission statement and how you empower learners.",
      visionSnippet:
        "[Our Vision Placeholder] Share MYRA's long-term vision for educational opportunity and student growth.",
      valuesSnippet:
        "[Our Values Placeholder] Highlight core principles such as integrity, clarity, and care.",
      commitmentSnippet:
        "[Our Commitment Placeholder] Describe MYRA's promise to students and families.",
      image: "/images/about-mentorship.jpg",
      imageAlt:
        "Educational advisor having a focused one-on-one conversation with a student",
      ctaLabel: "Read About Us",
      ctaHref: "/about",
    },

    servicesIntro: {
      eyebrow: "Educational Services",
      heading: "Introduction to Educational Services",
      description:
        "[Editable Introduction Placeholder] Present an overview of MYRA Educational Services' upcoming or confirmed offerings. Each service card below is ready to be populated with your official details.",
    },

    whyChoose: {
      eyebrow: "Why Choose MYRA",
      heading: "Designed Around Trust & Clarity",
      subheading:
        "Editable pillars highlighting how MYRA Educational Services supports students and families.",
      items: [
        {
          id: "pillar-1",
          title: "Professional Guidance",
          description:
            "[Editable Placeholder] Describe MYRA's structured, attentive approach to educational guidance.",
          icon: "compass",
        },
        {
          id: "pillar-2",
          title: "Student-Focused Approach",
          description:
            "[Editable Placeholder] Explain how consultations center on each student's individual goals.",
          icon: "users",
        },
        {
          id: "pillar-3",
          title: "Quality Educational Support",
          description:
            "[Editable Placeholder] Outline the standard of clarity and organization students can expect.",
          icon: "shieldCheck",
        },
        {
          id: "pillar-4",
          title: "Personalized Assistance",
          description:
            "[Editable Placeholder] Detail how MYRA adapts guidance to each learner's stage and questions.",
          icon: "heartHandshake",
        },
        {
          id: "pillar-5",
          title: "Commitment to Excellence",
          description:
            "[Editable Placeholder] Emphasize MYRA's dedication to ethical, transparent communication.",
          icon: "award",
        },
      ] satisfies WhyChooseItem[],
    },

    process: {
      eyebrow: "Our Approach",
      heading: "A Structured Path Forward",
      subheading:
        "An adaptable consultation journey ready to reflect MYRA Educational Services' confirmed process.",
      steps: [
        {
          step: "01",
          title: "Discover Your Aspirations",
          description:
            "We begin by understanding your academic interests, personal strengths, career ambitions, and the future you envision.",
          icon: "target",
        },
        {
          step: "02",
          title: "Receive Expert Guidance",
          description:
            "Explore carefully evaluated colleges and courses with clear information, personalized guidance, and a student-first approach.",
          icon: "lightbulb",
        },
        {
          step: "03",
          title: "Find Your Right Opportunity",
          description:
            "Discover suitable educational pathways by comparing courses, specialisations, eligibility, and admission opportunities.",
          icon: "bookOpen",
        },
        {
          step: "04",
          title: "Begin Your Future with Confidence",
          description:
            "Move ahead with a clear admission plan, organized next steps, and continued support from the MYRA team.",
          icon: "graduationCap",
        },
      ] satisfies ProcessStep[],
    },

    featuredInfo: {
      eyebrow: "Featured Information",
      heading: "Prepared for Your Official Updates",
      subheading:
        "Dedicated editorial slots for MYRA Educational Services' confirmed announcements, guides, and key highlights.",
      items: [
        {
          id: "featured-1",
          tag: "Editable Slot 01",
          title: "[Featured Announcement or Program Highlight]",
          description:
            "Replace this placeholder with confirmed information about MYRA's upcoming sessions, educational guides, or consultation availability.",
          isPlaceholder: true,
        },
        {
          id: "featured-2",
          tag: "Editable Slot 02",
          title: "[Student Resource or Orientation Note]",
          description:
            "Use this card to share verified updates, preparation checklists, or official notices for prospective students and families.",
          isPlaceholder: true,
        },
        {
          id: "featured-3",
          tag: "Editable Slot 03",
          title: "[Consultation & Enquiry Information]",
          description:
            "Customize this block with confirmed office hours, consultation formats, or regional availability once finalized.",
          isPlaceholder: true,
        },
      ] satisfies FeaturedInfoItem[],
    },

    cta: {
      heading: "Begin a Conversation With MYRA.",
      description:
        "Have questions or want to learn more once our confirmed services are published? Reach out to our team.",
      buttonLabel: "Contact Us",
      buttonHref: "/contact",
    },
  },

  /**
   * Editable Services Catalog — Placeholder Slots Ready for Confirmed Services
   */
  servicesPage: {
    eyebrow: "Our Services",
    heading: "Educational Services Built Around Clarity",
    subheading:
      "Placeholder service cards ready to be updated with MYRA Educational Services' confirmed offerings.",
    services: [
      {
        id: "service-slot-1",
        slug: "educational-service-01",
        title: "[Editable Service 01 — Title Placeholder]",
        shortDescription:
          "[Editable Placeholder] Brief overview of your first confirmed educational service, tailored to student goals.",
        fullDescription:
          "[Editable Full Description Placeholder] Replace this text in src/data/siteConfig.ts with the confirmed scope, format, and student outcomes for this service.",
        icon: "compass",
        image: "/images/about-mentorship.jpg",
        imageAlt: "Educational advisor consulting with a student in a bright studio",
        benefits: [
          "[Editable Benefit 01 — Add confirmed detail]",
          "[Editable Benefit 02 — Add confirmed detail]",
          "[Editable Benefit 03 — Add confirmed detail]",
        ],
        deliverablesNote:
          "Placeholder service slot — ready for MYRA's confirmed service details.",
        isPlaceholder: true,
      },
      {
        id: "service-slot-2",
        slug: "educational-service-02",
        title: "[Editable Service 02 — Title Placeholder]",
        shortDescription:
          "[Editable Placeholder] Concise summary of your second confirmed educational service or advisory offering.",
        fullDescription:
          "[Editable Full Description Placeholder] Update this section with confirmed eligibility, deliverables, and consultation structure.",
        icon: "graduationCap",
        image: "/images/services-guidance.jpg",
        imageAlt: "Minimalist academic planning workspace with notebook and laptop",
        benefits: [
          "[Editable Benefit 01 — Add confirmed detail]",
          "[Editable Benefit 02 — Add confirmed detail]",
          "[Editable Benefit 03 — Add confirmed detail]",
        ],
        deliverablesNote:
          "Placeholder service slot — ready for MYRA's confirmed service details.",
        isPlaceholder: true,
      },
      {
        id: "service-slot-3",
        slug: "educational-service-03",
        title: "[Editable Service 03 — Title Placeholder]",
        shortDescription:
          "[Editable Placeholder] Summary of your third confirmed educational service, resource, or support program.",
        fullDescription:
          "[Editable Full Description Placeholder] Customize with official MYRA Educational Services details once confirmed.",
        icon: "bookOpen",
        image: "/images/student-support.jpg",
        imageAlt: "University students collaborating in a bright modern commons",
        benefits: [
          "[Editable Benefit 01 — Add confirmed detail]",
          "[Editable Benefit 02 — Add confirmed detail]",
          "[Editable Benefit 03 — Add confirmed detail]",
        ],
        deliverablesNote:
          "Placeholder service slot — ready for MYRA's confirmed service details.",
        isPlaceholder: true,
      },
      {
        id: "service-slot-4",
        slug: "educational-service-04",
        title: "[Editable Service 04 — Title Placeholder]",
        shortDescription:
          "[Editable Placeholder] Additional customizable slot ready for another confirmed service from MYRA.",
        fullDescription:
          "[Editable Full Description Placeholder] Edit or remove this slot in src/data/siteConfig.ts to match your final service catalog.",
        icon: "sparkles",
        image: "/images/hero-campus.jpg",
        imageAlt: "Modern international university campus architecture",
        benefits: [
          "[Editable Benefit 01 — Add confirmed detail]",
          "[Editable Benefit 02 — Add confirmed detail]",
          "[Editable Benefit 03 — Add confirmed detail]",
        ],
        deliverablesNote:
          "Placeholder service slot — ready for MYRA's confirmed service details.",
        isPlaceholder: true,
      },
    ] satisfies ServiceItem[],
  },

  aboutPage: {
    eyebrow: "About Us",
    heading: "About MYRA Educational Services",
    intro:
      "“Beyond Education. Beyond Expectations. Building Brighter Futures.”\n\nMYRA Educational Services – Where Innovation Meets Education, and Dreams Become Destinations.",
    whoWeAre: {
      title: "Company Introduction",
      paragraphs: [
        "[Editable Paragraph 01] Introduce MYRA Educational Services—who you are, your educational philosophy, and the communities or learners you serve.",
        "[Editable Paragraph 02] Add confirmed background details about your advisory team, guiding principles, and student-first standards here.",
      ],
    },
    mission: {
      title: "Our Mission",
      description:
        "To empower students and families with transparent, technology-driven educational guidance, verified institutional insights, and personalized counselling—turning career aspirations into confident academic decisions.",
    },
    vision: {
      title: "Our Vision",
      description:
        "To be India's most trusted educational consultancy, where innovation meets education and every student discovers the right institution to build a brighter, purpose-driven future.",
    },
    values: {
      title: "Our Values",
      items: [
        {
          title: "Integrity & Trust",
          description:
            "We believe in honest guidance, transparent information, and building lasting trust with every student and parent.",
          icon: "shieldCheck",
        },
        {
          title: "Student-Centered Care",
          description:
            "Every student is unique. We understand individual dreams, respect their choices, and guide them towards the right opportunities.",
          icon: "heartHandshake",
        },
        {
          title: "Educational Excellence",
          description:
            "We strive to deliver quality college insights, meaningful guidance, and informed choices that shape brighter futures.",
          icon: "award",
        },
        {
          title: "Purposeful Growth",
          description:
            "We embrace innovation and continuous improvement to help students discover their potential and move confidently towards their ambitions.",
          icon: "sparkles",
        },
      ],
    },
    commitment: {
      title: "Our Commitment",
      description:
        "[Our Commitment Placeholder] Share MYRA Educational Services' commitment to every student and family who reaches out.",
      points: [
        "[Editable Commitment Point 01 — Clear, respectful communication]",
        "[Editable Commitment Point 02 — Confidential handling of student enquiries]",
        "[Editable Commitment Point 03 — Attentive, structured follow-through]",
      ],
    },
    approach: {
      title: "Our Approach",
      description:
        "How MYRA Educational Services organizes thoughtful guidance from initial enquiry to confident next steps.",
      pillars: [
        {
          step: "01",
          title: "Attentive Listening",
          description:
            "[Editable Pillar 01] Understanding each student's academic context, priorities, and questions first.",
        },
        {
          step: "02",
          title: "Structured Clarity",
          description:
            "[Editable Pillar 02] Presenting options and timelines in a calm, transparent format.",
        },
        {
          step: "03",
          title: "Consistent Support",
          description:
            "[Editable Pillar 03] Offering dependable guidance as students take their next steps.",
        },
      ],
    },
  },

  ourApproachPage: {
    eyebrow: "Our Approach",
    heading: "“Your Dreams Deserve the Right Direction. Your Future Deserves the Best Start.”",
    subheading:
      "At MYRA Educational Services, we turn career aspirations into clear opportunities. Through smart technology, personalized guidance, and carefully curated college choices, we help students discover their potential, choose the right path, and take their first confident step towards success.\n\nDiscover. Choose. Achieve. Your Future Starts with MYRA.",
    image: "/images/services-guidance.jpg",
    imageAlt: "Minimalist academic planning desk in soft natural daylight",
    principles: [
      {
        id: "listen-first",
        title: "Listening Before Advising",
        icon: "compass",
        description:
          "Understanding Your Dreams Before Shaping Your Future — Every student's aspirations, academic journey, and ambitions are different. We take the time to understand your goals, listen to your concerns, and recognize your priorities before recommending the right educational path.",
        highlights: [
          "Understanding Your Career Aspirations",
          "Evaluating Your Academic Background",
          "Considering Family Expectations & Priorities",
        ],
      },
      {
        id: "clarity-structure",
        title: "Clarity Over Complexity",
        icon: "bookOpen",
        description:
          "Making Important Decisions Easier and Smarter — Choosing a college is a major life decision. We simplify the admission journey by presenting relevant opportunities, clear comparisons, and practical guidance so students and parents can make informed decisions with confidence.",
        highlights: [
          "Clear College & Course Comparisons",
          "Step-by-Step Admission Guidance",
          "Transparent Admission Timelines",
        ],
      },
      {
        id: "ethical-guidance",
        title: "Integrity at Every Step",
        icon: "shieldCheck",
        description:
          "Your Future Deserves Honest Guidance — We believe trust is the foundation of every successful educational journey. Our approach focuses on transparent information, student-first recommendations, and consistent support to help you make decisions that truly align with your future.",
        highlights: [
          "Honest & Student-Centred Recommendations",
          "Private & Respectful Communication",
          "Dedicated Guidance & Continued Support",
        ],
      },
    ],
  },

  studentSupportPage: {
    eyebrow: "Student Support",
    heading: "Supporting Every Step of Your Educational Journey",
    subheading:
      "Editable student support pillars and frequently asked questions ready for MYRA's confirmed details.",
    image: "/images/student-support.jpg",
    imageAlt: "Students collaborating in a bright contemporary academic commons",
    pillars: [
      {
        id: "student-guidance",
        title: "Student Guidance",
        icon: "compass",
        description:
          "[Editable Placeholder] Structured consultations designed to help students evaluate choices with clarity.",
        highlights: [
          "[Editable Highlight 01]",
          "[Editable Highlight 02]",
          "[Editable Highlight 03]",
        ],
      },
      {
        id: "educational-resources",
        title: "Educational Resources",
        icon: "bookOpen",
        description:
          "[Editable Placeholder] Curated planning checklists and orientation materials to keep your journey organized.",
        highlights: [
          "[Editable Highlight 01]",
          "[Editable Highlight 02]",
          "[Editable Highlight 03]",
        ],
      },
      {
        id: "personalized-support",
        title: "Personalized Support",
        icon: "heartHandshake",
        description:
          "[Editable Placeholder] Attentive, human-centered assistance tailored to your questions and pace.",
        highlights: [
          "[Editable Highlight 01]",
          "[Editable Highlight 02]",
          "[Editable Highlight 03]",
        ],
      },
    ],
    faqs: [
      {
        id: "faq-1",
        question: "How can I contact MYRA Educational Services?",
        answer:
          "You can reach out using the enquiry form on our Contact Us page. Share your name, contact details, and message, and our team will respond once consultation channels are active.",
      },
      {
        id: "faq-2",
        question: "Where can I view MYRA's confirmed services?",
        answer:
          "[Editable Placeholder] Confirmed services will be published on the Our Services page. In the meantime, feel free to send an enquiry with your specific educational questions.",
      },
      {
        id: "faq-3",
        question: "Is the website content customizable for future updates?",
        answer:
          "Yes. Every service card, section heading, FAQ, and contact detail is centralized in src/data/siteConfig.ts for clean, instant updates.",
      },
      {
        id: "faq-4",
        question: "How does MYRA handle student enquiry privacy?",
        answer:
          "All details submitted through our Contact Us form are used solely to respond to your enquiry and are never sold or shared with unrelated third parties.",
      },
    ] satisfies FaqItem[],
  },

  contactPage: {
    eyebrow: "Contact Us",
    heading: "Let's Start a Conversation.",
    subheading:
      "Have a question for MYRA Educational Services? Complete the form below and our team will be glad to assist.",
    subjectOptions: [
      "General Enquiry",
      "Educational Services Information",
      "Consultation Request",
      "Partnership / Institutional Enquiry",
    ],
  },
} as const;
