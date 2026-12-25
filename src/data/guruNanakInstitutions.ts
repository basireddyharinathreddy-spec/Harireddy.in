import type {
  AcademicSchoolRecord,
  AdmissionRecord,
  CollegeGalleryItem,
  CollegeRecord,
  CollegeVideoItem,
  CourseFeeRecord,
  CourseRecord,
  FacilityRecord,
} from "@/types/platform";

const VERIFIED_DATE = "2026-12-25";
const OFFICIAL_SITE = "https://www.gnuindia.org/";

export const GNI_SCHOOLS: AcademicSchoolRecord[] = [
  {
    id: "sch-04-uiet",
    college_id: "col-04",
    name: "University Institute of Engineering & Technology (UIET)",
    short_name: "Engineering & Tech",
    overview:
      "Offers UGC-recognised B.Tech and M.Tech programmes across Computer Science, AI & ML, Data Science, IoT, Electronics & Communication, Civil, Mechanical, and Biotechnology.",
    departments: [
      "Computer Science & Engineering",
      "CSE – Artificial Intelligence & Machine Learning",
      "CSE – Data Science & IoT",
      "Electronics & Communication Engineering",
      "Civil & Mechanical Engineering",
      "Biotechnology",
    ],
    leadership: "Dean, University Institute of Engineering & Technology",
    facilities: [
      "Emerging Tech & AI Computing Centres",
      "ECE, VLSI & Embedded Labs",
      "Core Mechanical, Civil & Biotech Workshops",
    ],
    laboratories: [
      "AI, Machine Learning & Data Science Lab",
      "Cyber Security & IoT Innovation Lab",
      "Electronics, Mechanical & Civil Testing Labs",
    ],
    research_activities:
      "Sponsored R&D projects, Startup Incubation Hub, and Industry-Institute Interaction Cell.",
    career_scope:
      "Software Engineer, AI/ML Engineer, Data Scientist, Cyber Security Analyst, Core Engineer.",
    source_url: OFFICIAL_SITE,
  },
  {
    id: "sch-04-cs",
    college_id: "col-04",
    name: "University Institute of Computer Science & Applications",
    short_name: "Computer Applications",
    overview:
      "Offers career-focused undergraduate and postgraduate computing programmes including BCA, MCA, and B.Sc. in Digital Forensics.",
    departments: [
      "Bachelor of Computer Applications (BCA)",
      "Master of Computer Applications (MCA)",
      "B.Sc. Digital Forensics",
    ],
    leadership: "Dean, Computer Science & Applications",
    facilities: [
      "Dedicated Software & Cloud Computing Labs",
      "Digital Forensics & Cyber Investigation Lab",
    ],
    laboratories: [
      "Full Stack & Cloud Lab",
      "Digital Forensics Lab",
    ],
    research_activities:
      "Coding bootcamps, hackathons, and cybersecurity workshops.",
    career_scope:
      "Software Developer, Cloud Engineer, Cyber Forensics Specialist, Systems Analyst.",
    source_url: OFFICIAL_SITE,
  },
  {
    id: "sch-04-mgmt",
    college_id: "col-04",
    name: "University Institute of Management & Commerce",
    short_name: "Management & Commerce",
    overview:
      "Offers BBA (General & Business Analytics), MBA, and M.Com programmes designed for corporate leadership and analytical roles.",
    departments: [
      "BBA (General / Business Analytics)",
      "MBA (Finance, Marketing, HR, Analytics)",
      "M.Com",
    ],
    leadership: "Dean, Management & Commerce",
    facilities: [
      "Business Analytics Lab",
      "Executive Seminar & Case-Study Halls",
    ],
    laboratories: ["Business Intelligence & Analytics Lab"],
    research_activities:
      "Corporate case competitions, industry visits, and management conclaves.",
    career_scope:
      "Business Analyst, Financial Manager, Marketing Strategist, Operations Lead.",
    source_url: OFFICIAL_SITE,
  },
  {
    id: "sch-04-health",
    college_id: "col-04",
    name: "Health Sciences, Pharmacy, Law & Agriculture",
    short_name: "Pharmacy, Health, Law & Agri",
    overview:
      "Multidisciplinary university institutes covering Pharmaceutical Sciences (B.Pharm, Pharm.D), Nursing & Allied Health (BPT, B.Sc. Nursing, OTT, Cardiovascular, Radiology, Optometry), Law (B.A. LL.B., LL.B.), Agriculture, and Public Policy.",
    departments: [
      "University Institute of Pharmaceutical Sciences",
      "University Institute of Nursing & Allied Health Sciences",
      "University Institute of Law",
      "University Institute of Agriculture & Horticulture",
      "University Institute of Arts & Public Policy",
    ],
    leadership: "Deans of Health Sciences, Law, Agriculture & Arts",
    facilities: [
      "Pharmacy & Formulation Labs",
      "Clinical Nursing & Allied Health Simulation Labs",
      "Moot Court & Agricultural Research Fields",
    ],
    laboratories: [
      "Pharmaceutics & Pharmacology Labs",
      "Allied Health & Physiotherapy Clinics",
      "Soil Science & Horticulture Lab",
    ],
    research_activities:
      "Clinical research, agricultural innovation, legal aid clinics, and policy seminars.",
    career_scope:
      "Pharmacist, Physiotherapist, Clinical Specialist, Legal Counsel, Agricultural Scientist.",
    source_url: OFFICIAL_SITE,
  },
];

interface GnuCourseInput {
  id: string;
  schoolId: string;
  schoolName: string;
  title: string;
  degreeLevel: string;
  specialization: string;
  duration: string;
  eligibility: string;
  entranceExam: string;
  tuitionFee: string;
  feePeriod: string;
  careers: string;
}

const GNU_COURSE_INPUTS: GnuCourseInput[] = [
  {
    id: "crs-04-btech-cse",
    schoolId: "sch-04-uiet",
    schoolName: "University Institute of Engineering & Technology (UIET)",
    title: "B.Tech Computer Science & Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Core CSE, AI & Machine Learning, Data Science, IoT",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Mathematics and Chemistry/CS from a recognized board.",
    entranceExam: "University Merit / JEE Main / TS EAPCET",
    tuitionFee: "₹3.0 Lakhs – ₹8.0 Lakhs total programme range (varies by specialization; confirm via MYRA)",
    feePeriod: "Total Programme (Indicative)",
    careers: "Software Engineer, AI/ML Engineer, Data Scientist, Full Stack Developer.",
  },
  {
    id: "crs-04-btech-ece",
    schoolId: "sch-04-uiet",
    schoolName: "University Institute of Engineering & Technology (UIET)",
    title: "B.Tech Electronics & Communication Engineering",
    degreeLevel: "Undergraduate",
    specialization: "VLSI, Embedded Systems & IoT Communications",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Mathematics and Chemistry.",
    entranceExam: "University Merit / JEE Main / TS EAPCET",
    tuitionFee: "₹3.0 Lakhs – ₹8.0 Lakhs total programme range (confirm via MYRA)",
    feePeriod: "Total Programme (Indicative)",
    careers: "VLSI Engineer, Embedded Developer, Telecom Engineer.",
  },
  {
    id: "crs-04-btech-civil",
    schoolId: "sch-04-uiet",
    schoolName: "University Institute of Engineering & Technology (UIET)",
    title: "B.Tech Civil & Mechanical Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Structural Engineering, Smart Manufacturing & CAD/CAM",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Mathematics and Chemistry.",
    entranceExam: "University Merit / JEE Main / TS EAPCET",
    tuitionFee: "₹3.0 Lakhs – ₹8.0 Lakhs total programme range (confirm via MYRA)",
    feePeriod: "Total Programme (Indicative)",
    careers: "Civil Structural Engineer, Mechanical Design Engineer, Project Manager.",
  },
  {
    id: "crs-04-bca",
    schoolId: "sch-04-cs",
    schoolName: "University Institute of Computer Science & Applications",
    title: "BCA (Bachelor of Computer Applications)",
    degreeLevel: "Undergraduate",
    specialization: "Software Development, Cloud & Digital Technologies",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream from a recognized board.",
    entranceExam: "Merit-based admission",
    tuitionFee: "₹3.0 Lakhs – ₹5.0 Lakhs total programme range (indicative; confirm via MYRA)",
    feePeriod: "Total Programme (Indicative)",
    careers: "Software Developer, Web Developer, Systems Analyst.",
  },
  {
    id: "crs-04-bba",
    schoolId: "sch-04-mgmt",
    schoolName: "University Institute of Management & Commerce",
    title: "BBA (General & Business Analytics)",
    degreeLevel: "Undergraduate",
    specialization: "General Management & Business Analytics",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream from a recognized board.",
    entranceExam: "Merit-based admission",
    tuitionFee: "₹3.0 Lakhs – ₹5.0 Lakhs total programme range (indicative; confirm via MYRA)",
    feePeriod: "Total Programme (Indicative)",
    careers: "Business Analyst, Marketing Executive, Operations Associate.",
  },
  {
    id: "crs-04-bpharm",
    schoolId: "sch-04-health",
    schoolName: "Health Sciences, Pharmacy, Law & Agriculture",
    title: "B.Pharm & Pharm.D",
    degreeLevel: "Undergraduate",
    specialization: "Pharmaceutical Sciences & Clinical Pharmacy",
    duration: "4 Years (B.Pharm) / 6 Years (Pharm.D)",
    eligibility: "10+2 with Physics, Chemistry and Biology/Mathematics.",
    entranceExam: "Merit / TS EAPCET / State Norms",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Clinical Pharmacist, R&D Scientist, Regulatory Affairs Specialist.",
  },
  {
    id: "crs-04-allied",
    schoolId: "sch-04-health",
    schoolName: "Health Sciences, Pharmacy, Law & Agriculture",
    title: "BPT & B.Sc. Allied Health Sciences (Nursing / OTT / Cardiology / Radiology / Optometry)",
    degreeLevel: "Undergraduate",
    specialization: "Physiotherapy, Nursing, Anaesthesia & OTT, Cardiovascular, Radiology, Optometry",
    duration: "3–4.5 Years",
    eligibility: "10+2 with Physics, Chemistry and Biology.",
    entranceExam: "Merit-based admission",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Physiotherapist, Registered Nurse, Clinical Imaging & Cardiology Technologist.",
  },
  {
    id: "crs-04-agri",
    schoolId: "sch-04-health",
    schoolName: "Health Sciences, Pharmacy, Law & Agriculture",
    title: "B.Sc. (Hons.) Agriculture & Horticulture",
    degreeLevel: "Undergraduate",
    specialization: "Agronomy, Horticulture & Food Science",
    duration: "4 Years",
    eligibility: "10+2 with Science (PCB / PCM / Agriculture).",
    entranceExam: "Merit-based admission",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Agricultural Officer, Agribusiness Manager, Horticulture Specialist.",
  },
  {
    id: "crs-04-law",
    schoolId: "sch-04-health",
    schoolName: "Health Sciences, Pharmacy, Law & Agriculture",
    title: "B.A. LL.B. (Hons.) & LL.B. (Hons.)",
    degreeLevel: "Undergraduate",
    specialization: "Corporate, Constitutional & Criminal Law",
    duration: "5 Years (B.A. LL.B.) / 3 Years (LL.B.)",
    eligibility: "10+2 (for B.A. LL.B.) or Bachelor's degree (for LL.B.).",
    entranceExam: "CLAT / TS LAWCET / University Screening",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Advocate, Corporate Legal Counsel, Judicial Services Aspirant.",
  },
  {
    id: "crs-04-mtech",
    schoolId: "sch-04-uiet",
    schoolName: "University Institute of Engineering & Technology (UIET)",
    title: "M.Tech (CSE / Emerging Technologies)",
    degreeLevel: "Postgraduate",
    specialization: "Computer Science, AI & Advanced Engineering",
    duration: "2 Years (4 Semesters)",
    eligibility: "B.Tech / B.E. in relevant discipline with minimum 50% marks.",
    entranceExam: "GATE / PGECET / University Screening",
    tuitionFee: "₹2.0 Lakhs – ₹4.0 Lakhs total programme range (indicative; confirm via MYRA)",
    feePeriod: "Total Programme (Indicative)",
    careers: "Senior R&D Engineer, Systems Architect, Technical Lead.",
  },
  {
    id: "crs-04-mba",
    schoolId: "sch-04-mgmt",
    schoolName: "University Institute of Management & Commerce",
    title: "MBA (Master of Business Administration)",
    degreeLevel: "Postgraduate",
    specialization: "Finance, Marketing, HR & Business Analytics",
    duration: "2 Years (4 Semesters)",
    eligibility: "Bachelor's degree in any discipline with minimum 50% marks.",
    entranceExam: "CAT / MAT / TS ICET / University Screening",
    tuitionFee: "₹2.0 Lakhs – ₹4.0 Lakhs total programme range (indicative; confirm via MYRA)",
    feePeriod: "Total Programme (Indicative)",
    careers: "Corporate Manager, Business Consultant, Financial Analyst.",
  },
  {
    id: "crs-04-mca",
    schoolId: "sch-04-cs",
    schoolName: "University Institute of Computer Science & Applications",
    title: "MCA (Master of Computer Applications)",
    degreeLevel: "Postgraduate",
    specialization: "Enterprise Software, Cloud & Data Systems",
    duration: "2 Years (4 Semesters)",
    eligibility: "BCA / B.Sc. (CS/IT) or Bachelor's degree with Mathematics.",
    entranceExam: "TS ICET / University Screening",
    tuitionFee: "₹2.0 Lakhs – ₹4.0 Lakhs total programme range (indicative; confirm via MYRA)",
    feePeriod: "Total Programme (Indicative)",
    careers: "Software Architect, Cloud Engineer, Full Stack Developer.",
  },
];

export const GNI_COURSES: CourseRecord[] = GNU_COURSE_INPUTS.map((c) => ({
  id: c.id,
  college_id: "col-04",
  school_id: c.schoolId,
  school_name: c.schoolName,
  department: c.schoolName,
  title: c.title,
  degree_level: c.degreeLevel,
  specialization: c.specialization,
  duration: c.duration,
  eligibility: c.eligibility,
  entrance_exam: c.entranceExam,
  career_opportunities: c.careers,
  academic_year: "2026–27",
  source_url: OFFICIAL_SITE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const GNI_COURSE_FEES: CourseFeeRecord[] = GNU_COURSE_INPUTS.map((c) => ({
  id: `fee-${c.id}`,
  course_id: c.id,
  tuition_fee: c.tuitionFee,
  fee_period: c.feePeriod,
  additional_fees_note:
    "Hostel, mess, transport, and university examination/registration fees apply separately. Contact MYRA for exact semester-wise breakdown.",
  source_url: OFFICIAL_SITE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const GNI_ADMISSION_RECORD: AdmissionRecord = {
  id: "adm-04",
  college_id: "col-04",
  admission_process:
    "Admissions to Guru Nanak University (Hyderabad) are conducted based on qualifying examination merit and national/state entrance scores (JEE Main, TS EAPCET, CLAT, CAT/MAT, TS ICET, GATE). MYRA Educational Services manages complete student counselling, scholarship evaluation, and admission assistance.",
  important_dates:
    "2026–27 admissions open. Contact MYRA for exact counselling and document verification dates.",
  required_documents:
    "10th & 12th Mark Sheets and Certificates; Graduation Certificates (for PG); Entrance Exam Rank Card (where applicable); Transfer & Migration Certificate; Photo ID & Passport Photographs.",
  application_info:
    "Enquire exclusively through MYRA Educational Services for eligibility verification, scholarship assessment, and guided admission support.",
  announcement_title: "2026–27 Admissions Open at Guru Nanak University",
  announcement_body:
    "UG, PG, and Doctoral admissions open across UIET, Computing, Management, Pharmacy, Allied Health, Law, and Agriculture.",
  announcement_expires_at: null,
  source_url: OFFICIAL_SITE,
  verification_status: "Verified",
  last_updated_date: VERIFIED_DATE,
};

export const GNI_FACILITIES_RECORD: FacilityRecord = {
  id: "fac-04",
  college_id: "col-04",
  campus_infrastructure:
    "Green, pollution-free 100-acre campus in Ibrahimpatnam, Hyderabad with indoor/outdoor sports complexes, student clubs, coding bootcamps, and annual cultural festivals.",
  hostel_availability:
    "Extensive on-campus boys' and girls' hostels with 3-sharing common/attached toilet and AC room configurations (~₹85,000–₹1,30,000+/year), Wi-Fi, water coolers, geysers, laundry, 24/7 security, and veg/non-veg mess.",
  transport_availability:
    "Dedicated university bus fleet connecting Ibrahimpatnam campus across Hyderabad.",
  library_labs:
    "Central digital and print library; dedicated UIET computing centres, AI & cyber labs, pharmacy & allied health clinics, moot court, and agricultural research fields.",
  source_url: OFFICIAL_SITE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
};

export const GNI_GALLERY_ITEMS: CollegeGalleryItem[] = [
  {
    id: "gal-04-1",
    college_id: "col-04",
    image_url: "/images/gni/gnit-building.webp",
    caption: "Guru Nanak University Academic Building, Ibrahimpatnam, Hyderabad",
    category: "Main Campus",
    source_url: OFFICIAL_SITE,
    source_label: "Guru Nanak University Official",
    sort_order: 1,
  },
  {
    id: "gal-04-2",
    college_id: "col-04",
    image_url: "/images/gni/campus-slide-1.jpg",
    caption: "100-Acre Green Campus & Academic Blocks",
    category: "Main Campus",
    source_url: OFFICIAL_SITE,
    source_label: "Guru Nanak University Official",
    sort_order: 2,
  },
  {
    id: "gal-04-3",
    college_id: "col-04",
    image_url: "/images/gni/ece-infra-1.webp",
    caption: "Engineering & Technology Laboratories",
    category: "Laboratories",
    source_url: OFFICIAL_SITE,
    source_label: "Guru Nanak University Official",
    sort_order: 3,
  },
  {
    id: "gal-04-4",
    college_id: "col-04",
    image_url: "/images/gni/ece-infra-2.webp",
    caption: "Computing & Research Infrastructure",
    category: "Laboratories",
    source_url: OFFICIAL_SITE,
    source_label: "Guru Nanak University Official",
    sort_order: 4,
  },
  {
    id: "gal-04-5",
    college_id: "col-04",
    image_url: "/images/gni/annual-1.webp",
    caption: "Annual Cultural & Student Life Celebrations",
    category: "Student Life",
    source_url: OFFICIAL_SITE,
    source_label: "Guru Nanak University Official",
    sort_order: 5,
  },
  {
    id: "gal-04-6",
    college_id: "col-04",
    image_url: "/images/gni/annual-2.webp",
    caption: "Campus Events & Student Activities",
    category: "Events & Activities",
    source_url: OFFICIAL_SITE,
    source_label: "Guru Nanak University Official",
    sort_order: 6,
  },
];

export const GNI_VIDEO_ITEMS: CollegeVideoItem[] = [];

export const GNI_COLLEGE_RECORD: CollegeRecord = {
  id: "col-04",
  slug: "guru-nanak-university",
  name: "Guru Nanak University",
  location: "Ibrahimpatnam, Ranga Reddy District, Hyderabad, Telangana – 501506",
  institution_type: "Private University (Telangana State Private Universities Act · UGC Recognised)",
  logo_url: "/images/gni/logo.webp",
  campus_image_url: "/images/gni/gnit-building.webp",
  short_description:
    "UGC-recognised private multidisciplinary university on a 100-acre green campus in Ibrahimpatnam, Hyderabad, offering UG, PG, Diploma, and Ph.D. programmes across Engineering, Computing, Management, Pharmacy, Allied Health, Law, and Agriculture.",
  about_text:
    "Guru Nanak University (GNU), located at Ibrahimpatnam, Ranga Reddy District, Hyderabad, Telangana, is a private university established under the Telangana State Private Universities Act and recognised by the University Grants Commission (UGC). Building on the educational legacy of Guru Nanak Educational Society, GNU operates specialized university institutes across Engineering & Technology (UIET), Computer Science & Applications, Management, Pharmacy, Nursing & Allied Health Sciences, Law, Agriculture, and Public Policy.",
  affiliation_accreditation:
    "UGC Recognised Private University | Established under Telangana State Private Universities Act",
  placement_info:
    "Department of Training and Placements conducts pre-placement training, coding bootcamps, internships, and corporate recruitment drives—providing placement assistance without guaranteeing job placement.",
  contact_email: "",
  contact_phone: "",
  website_url: "",
  address: "Ibrahimpatnam, Ranga Reddy District, Hyderabad, Telangana, India – 501506",
  source_url: OFFICIAL_SITE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
  is_featured: true,
  status: "published",
  updated_at: VERIFIED_DATE,
  university_details: {
    established_year: "Telangana Private University (2001 Educational Legacy)",
    founder_management: "Guru Nanak Educational Society, Hyderabad",
    campus_area: "100-Acre Green Campus · Ibrahimpatnam, Hyderabad",
    vision_mission:
      "To nurture globally competent professionals through multidisciplinary academic excellence, hands-on research, industry-academia connect, and ethical leadership.",
    milestones: [
      "Recognised by the University Grants Commission (UGC) under the Telangana State Private Universities Act.",
      "100-acre integrated, pollution-free campus in Ibrahimpatnam, Hyderabad.",
      "Multidisciplinary institutes spanning Engineering, Computing, Management, Pharmacy, Law, Nursing & Agriculture.",
      "Merit-based and entrance-score scholarships available for eligible applicants.",
    ],
    schools: GNI_SCHOOLS,
    scholarships: [
      {
        name: "Merit & Entrance Score Scholarships",
        waiver: "Up to 50% Tuition Fee Concession (for eligible tracks)",
        criteria: "Based on qualifying board exam marks and national/state entrance scores (JEE, CUET, etc.).",
        retention: "Continuation subject to university academic performance norms.",
      },
    ],
    hostel_fees_detail:
      "On-campus boys' and girls' hostels with 3-sharing common toilet, attached toilet, and AC options (~₹85,000–₹1,30,000+/year; confirm exact room-wise schedule via MYRA).",
    mess_transport_detail:
      "Hygienic mess serving vegetarian and non-vegetarian meals; dedicated bus fleet connecting Hyderabad.",
    placements: {
      year: "2025–26",
      highest_international: "Information currently unavailable. Contact MYRA for guidance.",
      highest_domestic: "Information currently unavailable. Contact MYRA for guidance.",
      average_package: "Information currently unavailable. Contact MYRA for guidance.",
      recruiters_count: "IT, Core Engineering, Healthcare & Corporate Partners",
      top_recruiters: [
        "IT & Software Services",
        "Product & Cloud Firms",
        "Core Engineering Companies",
        "Healthcare & Pharma Partners",
      ],
      career_support:
        "Department of Training and Placements conducts coding bootcamps, soft-skills grooming, internships, and campus recruitment drives—offering placement assistance without guaranteeing employment.",
      source_note: "Verified from gnuindia.org official university disclosures.",
    },
    facilities_detail: [
      {
        title: "100-Acre Integrated Campus",
        description: "Green, pollution-free academic campus in Ibrahimpatnam, Hyderabad.",
      },
      {
        title: "UIET & Computing Laboratories",
        description: "Modern labs for CSE, AI & ML, Data Science, IoT, Digital Forensics, and Core Engineering.",
      },
      {
        title: "Central Digital Library",
        description: "Extensive technical, medical, legal, and management collections.",
      },
      {
        title: "On-Campus Residential Hostels",
        description: "AC and Non-AC sharing rooms with Wi-Fi, geysers, laundry, and 24/7 security.",
      },
      {
        title: "Sports & Student Clubs",
        description: "Indoor/outdoor sports complexes, cultural clubs, and technical societies.",
      },
      {
        title: "Hyderabad Bus Connectivity",
        description: "University bus routes covering key residential hubs across Hyderabad.",
      },
    ],
    grievance_antiragging: {
      grm_info: "Dedicated Anti-Ragging & Student Grievance Redressal Committee.",
      helpline: "Contact MYRA Educational Services for admission & counselling assistance.",
      email: "MYRA Counselling Desk",
      anti_ragging_chair: "GNU Anti-Ragging Committee",
    },
    research_collaborations:
      "Industry-academia MoUs, Startup Incubation Hub, and interdisciplinary R&D centres.",
    faqs: [
      {
        question: "Is Guru Nanak University UGC approved?",
        answer:
          "Yes, Guru Nanak University (GNU), Hyderabad is established under the Telangana State Private Universities Act and recognised by the University Grants Commission (UGC).",
      },
      {
        question: "What courses does Guru Nanak University offer?",
        answer:
          "GNU offers UG, PG, Diploma, and Doctoral programmes across Engineering (B.Tech/M.Tech), Computer Applications (BCA/MCA), Management (BBA/MBA), Pharmacy (B.Pharm/Pharm.D), Allied Health Sciences & Nursing, Law, and Agriculture.",
      },
      {
        question: "Are hostel facilities available at GNU Hyderabad?",
        answer:
          "Yes, separate on-campus hostels for male and female students are available with AC and non-AC sharing options, Wi-Fi, laundry, 24/7 security, and veg/non-veg mess.",
      },
      {
        question: "How can I apply to Guru Nanak University through MYRA?",
        answer:
          "Submit the MYRA Student Enquiry Form on this page. Our counsellors will guide you on course eligibility, scholarship options, fees, and admission steps.",
      },
    ],
    services_matrix: [],
  },
};
