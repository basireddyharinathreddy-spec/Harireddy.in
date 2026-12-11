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

const VERIFIED_DATE = "2026-12-05";
const OFFICIAL_SITE = "https://www.gnithyd.ac.in/";
const INTAKE_SOURCE = "https://www.gnithyd.ac.in/course-intake.php";
const INFRA_SOURCE = "https://www.gnithyd.ac.in/infrastructure.php";
const YT_CHANNEL = "https://www.youtube.com/@GNInstitutions";

export const GNI_SCHOOLS: AcademicSchoolRecord[] = [
  {
    id: "sch-04-gnit",
    college_id: "col-04",
    name: "Guru Nanak Institute of Technology (GNIT)",
    short_name: "GNIT",
    overview:
      "Autonomous engineering institution approved by AICTE, New Delhi, affiliated to JNTUH, NAAC A+ accredited, and NBA accredited for eligible programmes—offering 8 verified B.Tech branches at Ibrahimpatnam, Hyderabad.",
    departments: [
      "Computer Science & Engineering (Intake: 360)",
      "CSE – AI & Machine Learning (Intake: 180)",
      "CSE – Cyber Security (Intake: 120)",
      "Information Technology (Intake: 120)",
      "Electronics & Communication Engineering (Intake: 120)",
      "Electrical & Electronics Engineering (Intake: 60)",
      "Civil Engineering (Intake: 60)",
      "Mechanical Engineering (Intake: 60)",
    ],
    leadership: "Principal & Academic Council, GNIT (Autonomous)",
    facilities: [
      "Block-D Computer Science & Emerging Tech Labs",
      "ECE, Embedded Systems & VLSI Labs",
      "EEE, Mechanical & Civil Engineering Workshops",
      "Central Library & Seminar Halls",
    ],
    laboratories: [
      "AI, Machine Learning & Cyber Security Computing Labs",
      "Electronics & Communication Engineering Lab",
      "Electrical & Electronics Engineering Lab",
      "Mechanical & Civil Material Testing Workshops",
    ],
    research_activities:
      "Industry-Institute Interaction Cell, Hands-on ML Bootcamps, and Research & Development Consultancy Hub.",
    career_scope:
      "Software Engineer, AI/ML Engineer, Cyber Security Analyst, Electronics Engineer, Civil & Mechanical Project Engineer.",
    source_url: INTAKE_SOURCE,
  },
  {
    id: "sch-04-gnitc",
    college_id: "col-04",
    name: "Guru Nanak Institutions Technical Campus (GNITC)",
    short_name: "GNITC",
    overview:
      "Autonomous constituent technical campus under Guru Nanak Institutions, Ibrahimpatnam, Hyderabad, affiliated to JNTUH and approved by AICTE—offering B.Tech programmes across CSE, AI & ML, Data Science, Cyber Security, IT, ECE, EEE, Civil, and Mechanical Engineering.",
    departments: [
      "Computer Science & Engineering",
      "CSE – AI & Machine Learning",
      "CSE – Data Science",
      "CSE – Cyber Security",
      "Information Technology",
      "Electronics & Communication Engineering",
      "Electrical & Electronics Engineering",
      "Civil & Mechanical Engineering",
    ],
    leadership: "Director & Academic Leadership, GNITC (Autonomous)",
    facilities: [
      "100-Acre Integrated GNI Campus Infrastructure",
      "Dedicated Computing & Data Science Centres",
      "Core Engineering Laboratories & Drawing Halls",
      "Indoor & Outdoor Sports Complex",
    ],
    laboratories: [
      "CSE, AI & Data Science Computing Centre",
      "Cyber Security & Network Defense Lab",
      "ECE & EEE Engineering Laboratories",
      "Mechanical & Civil Engineering Workshops",
    ],
    research_activities:
      "Sponsored R&D, Startup Incubation Hub, and Industry-Integrated Technical Training.",
    career_scope:
      "Full Stack Developer, Data Scientist, Cloud & Cyber Engineer, Core Electronics & Mechanical Engineer.",
    source_url: OFFICIAL_SITE,
  },
];

interface GniCourseSpec {
  id: string;
  institution: "GNIT" | "GNITC";
  schoolId: string;
  schoolName: string;
  title: string;
  specialization: string;
  intake?: string;
  subjects: string;
  careers: string;
}

const GNI_COURSE_SPECS: GniCourseSpec[] = [
  // GNIT B.Tech (8 verified branches)
  {
    id: "crs-04-gnit-cse",
    institution: "GNIT",
    schoolId: "sch-04-gnit",
    schoolName: "Guru Nanak Institute of Technology (GNIT)",
    title: "B.Tech Computer Science and Engineering (GNIT)",
    specialization: "Computer Science & Engineering · Intake: 360",
    intake: "360",
    subjects: "Data Structures, Algorithms, OS, DBMS, Computer Networks, Cloud & Software Engineering.",
    careers: "Software Engineer, Systems Architect, Full Stack Developer.",
  },
  {
    id: "crs-04-gnit-aiml",
    institution: "GNIT",
    schoolId: "sch-04-gnit",
    schoolName: "Guru Nanak Institute of Technology (GNIT)",
    title: "B.Tech CSE – Artificial Intelligence & Machine Learning (GNIT)",
    specialization: "Artificial Intelligence & Machine Learning · Intake: 180",
    intake: "180",
    subjects: "Machine Learning, Deep Learning, Neural Networks, NLP & Python.",
    careers: "AI/ML Engineer, Data Scientist, Applied AI Developer.",
  },
  {
    id: "crs-04-gnit-cyber",
    institution: "GNIT",
    schoolId: "sch-04-gnit",
    schoolName: "Guru Nanak Institute of Technology (GNIT)",
    title: "B.Tech CSE – Cyber Security (GNIT)",
    specialization: "Cyber Security · Intake: 120",
    intake: "120",
    subjects: "Cryptography, Network Security, Ethical Hacking & Digital Forensics.",
    careers: "Cyber Security Analyst, SOC Engineer, Penetration Tester.",
  },
  {
    id: "crs-04-gnit-it",
    institution: "GNIT",
    schoolId: "sch-04-gnit",
    schoolName: "Guru Nanak Institute of Technology (GNIT)",
    title: "B.Tech Information Technology (GNIT)",
    specialization: "Information Technology · Intake: 120",
    intake: "120",
    subjects: "Enterprise IT, Web Technologies, Cloud Infrastructure & Database Systems.",
    careers: "IT Systems Engineer, Cloud Administrator, Software Developer.",
  },
  {
    id: "crs-04-gnit-ece",
    institution: "GNIT",
    schoolId: "sch-04-gnit",
    schoolName: "Guru Nanak Institute of Technology (GNIT)",
    title: "B.Tech Electronics & Communication Engineering (GNIT)",
    specialization: "Electronics & Communication Engineering · Intake: 120",
    intake: "120",
    subjects: "Analog & Digital Electronics, VLSI, Embedded Systems & Signal Processing.",
    careers: "VLSI Design Engineer, Embedded Systems Developer, Telecom Engineer.",
  },
  {
    id: "crs-04-gnit-eee",
    institution: "GNIT",
    schoolId: "sch-04-gnit",
    schoolName: "Guru Nanak Institute of Technology (GNIT)",
    title: "B.Tech Electrical & Electronics Engineering (GNIT)",
    specialization: "Electrical & Electronics Engineering · Intake: 60",
    intake: "60",
    subjects: "Power Systems, Electrical Machines, Power Electronics & Control Systems.",
    careers: "Power Systems Engineer, Electrical Design Engineer, Automation Lead.",
  },
  {
    id: "crs-04-gnit-civil",
    institution: "GNIT",
    schoolId: "sch-04-gnit",
    schoolName: "Guru Nanak Institute of Technology (GNIT)",
    title: "B.Tech Civil Engineering (GNIT)",
    specialization: "Civil Engineering · Intake: 60",
    intake: "60",
    subjects: "Structural Engineering, Geotech, Transportation, Surveying & CAD.",
    careers: "Structural Engineer, Infrastructure Project Manager, Site Engineer.",
  },
  {
    id: "crs-04-gnit-mech",
    institution: "GNIT",
    schoolId: "sch-04-gnit",
    schoolName: "Guru Nanak Institute of Technology (GNIT)",
    title: "B.Tech Mechanical Engineering (GNIT)",
    specialization: "Mechanical Engineering · Intake: 60",
    intake: "60",
    subjects: "Thermodynamics, Fluid Mechanics, CAD/CAM & Manufacturing Systems.",
    careers: "Mechanical Design Engineer, Production Engineer, Automotive Specialist.",
  },

  // GNITC B.Tech (9 verified branches)
  {
    id: "crs-04-gnitc-cse",
    institution: "GNITC",
    schoolId: "sch-04-gnitc",
    schoolName: "Guru Nanak Institutions Technical Campus (GNITC)",
    title: "B.Tech Computer Science and Engineering (GNITC)",
    specialization: "Computer Science & Engineering",
    subjects: "Data Structures, Algorithms, Operating Systems, DBMS & Cloud Computing.",
    careers: "Software Engineer, Full Stack Developer, Systems Architect.",
  },
  {
    id: "crs-04-gnitc-aiml",
    institution: "GNITC",
    schoolId: "sch-04-gnitc",
    schoolName: "Guru Nanak Institutions Technical Campus (GNITC)",
    title: "B.Tech CSE – Artificial Intelligence & Machine Learning (GNITC)",
    specialization: "Artificial Intelligence & Machine Learning",
    subjects: "Machine Learning, Deep Learning, Computer Vision & MLOps.",
    careers: "AI/ML Engineer, Data Scientist, AI Product Developer.",
  },
  {
    id: "crs-04-gnitc-ds",
    institution: "GNITC",
    schoolId: "sch-04-gnitc",
    schoolName: "Guru Nanak Institutions Technical Campus (GNITC)",
    title: "B.Tech CSE – Data Science (GNITC)",
    specialization: "Data Science & Analytics",
    subjects: "Statistical Modelling, Big Data Analytics, Data Mining & Visualization.",
    careers: "Data Scientist, Data Analyst, Business Intelligence Engineer.",
  },
  {
    id: "crs-04-gnitc-cyber",
    institution: "GNITC",
    schoolId: "sch-04-gnitc",
    schoolName: "Guru Nanak Institutions Technical Campus (GNITC)",
    title: "B.Tech CSE – Cyber Security (GNITC)",
    specialization: "Cyber Security",
    subjects: "Network Security, Ethical Hacking, Cryptography & Cloud Defense.",
    careers: "Cyber Security Analyst, SOC Engineer, Security Consultant.",
  },
  {
    id: "crs-04-gnitc-it",
    institution: "GNITC",
    schoolId: "sch-04-gnitc",
    schoolName: "Guru Nanak Institutions Technical Campus (GNITC)",
    title: "B.Tech Information Technology (GNITC)",
    specialization: "Information Technology",
    subjects: "Web Systems, Enterprise IT, Cloud & Database Management.",
    careers: "IT Engineer, Software Developer, Cloud Support Lead.",
  },
  {
    id: "crs-04-gnitc-ece",
    institution: "GNITC",
    schoolId: "sch-04-gnitc",
    schoolName: "Guru Nanak Institutions Technical Campus (GNITC)",
    title: "B.Tech Electronics & Communication Engineering (GNITC)",
    specialization: "Electronics & Communication Engineering",
    subjects: "VLSI, Embedded Systems, Communication Networks & Microcontrollers.",
    careers: "VLSI Engineer, Embedded Developer, Telecom Engineer.",
  },
  {
    id: "crs-04-gnitc-eee",
    institution: "GNITC",
    schoolId: "sch-04-gnitc",
    schoolName: "Guru Nanak Institutions Technical Campus (GNITC)",
    title: "B.Tech Electrical & Electronics Engineering (GNITC)",
    specialization: "Electrical & Electronics Engineering",
    subjects: "Power Systems, Machines, Smart Grids & Control Systems.",
    careers: "Electrical Engineer, Power Systems Specialist.",
  },
  {
    id: "crs-04-gnitc-civil",
    institution: "GNITC",
    schoolId: "sch-04-gnitc",
    schoolName: "Guru Nanak Institutions Technical Campus (GNITC)",
    title: "B.Tech Civil Engineering (GNITC)",
    specialization: "Civil Engineering",
    subjects: "Structural Design, Surveying, Geotechnical & Construction Mgmt.",
    careers: "Civil Engineer, Structural Designer, Project Manager.",
  },
  {
    id: "crs-04-gnitc-mech",
    institution: "GNITC",
    schoolId: "sch-04-gnitc",
    schoolName: "Guru Nanak Institutions Technical Campus (GNITC)",
    title: "B.Tech Mechanical Engineering (GNITC)",
    specialization: "Mechanical Engineering",
    subjects: "Thermodynamics, Manufacturing, Robotics & CAD/CAM.",
    careers: "Mechanical Engineer, Manufacturing & Design Lead.",
  },
];

export const GNI_COURSES: CourseRecord[] = GNI_COURSE_SPECS.map((spec) => ({
  id: spec.id,
  college_id: "col-04",
  school_id: spec.schoolId,
  school_name: spec.schoolName,
  department: spec.institution,
  title: spec.title,
  degree_level: "B.Tech",
  specialization: spec.specialization,
  duration: "4 Years (8 Semesters)",
  eligibility:
    "10+2 with Physics, Chemistry & Mathematics (PCM) and valid TG EAPCET / JEE Main / qualifying merit as per Telangana State & JNTUH norms.",
  required_subjects: spec.subjects,
  curriculum_highlights: spec.subjects,
  career_opportunities: spec.careers,
  internship_opportunities:
    "Industry-Institute Interaction Cell internships & final-year capstone projects.",
  academic_year: "2026–27",
  source_url: spec.institution === "GNIT" ? INTAKE_SOURCE : OFFICIAL_SITE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const GNI_COURSE_FEES: CourseFeeRecord[] = GNI_COURSE_SPECS.map(
  (spec) => ({
    id: spec.id.replace("crs-", "fee-"),
    course_id: spec.id,
    tuition_fee: "₹1,29,000",
    fee_period: "Per Year",
    annual_fee: "₹1,29,000 / year",
    additional_fees_note:
      "Published annual tuition fee. JNTUH University fee (~₹5,500), NBA fee (~₹3,000), hostel, and transport charges are separate.",
    academic_year: "2026–27",
    source_url: OFFICIAL_SITE,
    verification_status: "Verified",
    last_verified_date: VERIFIED_DATE,
  })
);

export const GNI_ADMISSION_RECORD: AdmissionRecord = {
  id: "adm-04",
  college_id: "col-04",
  admission_process:
    "1. Submit an enquiry selecting your preferred institution (GNIT or GNITC) and B.Tech branch. 2. Verify 10+2 PCM eligibility and TG EAPCET / JEE Main score. 3. Complete document verification and counselling. 4. Confirm seat allotment for AY 2026–27.",
  important_dates: "AY 2026–27 B.Tech Admissions Open (GNIT & GNITC)",
  required_documents:
    "10th & 12th Mark Sheets, TG EAPCET / JEE Main Rank Card, Transfer & Migration Certificates, Bonafide/Study Certificates, Aadhaar ID, Passport-size Photographs.",
  application_info:
    "All Guru Nanak Institutions (GNIT & GNITC) enquiries on this platform are handled directly through our integrated admissions desk.",
  announcement_title: "Guru Nanak Institutions Hyderabad — 2026–27 B.Tech Admissions",
  announcement_body:
    "Applications for B.Tech programmes at GNIT and GNITC (Ibrahimpatnam, Hyderabad) are open for 2026–27.",
  announcement_expires_at: "2027-08-31",
  source_url: INTAKE_SOURCE,
  verification_status: "Verified",
  last_updated_date: VERIFIED_DATE,
};

export const GNI_FACILITIES_RECORD: FacilityRecord = {
  id: "fac-04",
  college_id: "col-04",
  campus_infrastructure:
    "100-acre campus with 5,00,000 sq. ft. built-up area at Ibrahimpatnam, Hyderabad featuring Block-D CSE & Emerging Tech wings, seminar halls, auditorium, R&D hub, and green spaces.",
  hostel_availability:
    "Separate on-campus Boys' and Girls' hostels with furnished rooms, 24x7 security, and mess facilities (charges separate from tuition).",
  transport_availability:
    "Dedicated college bus fleet connecting major Hyderabad corridors to Ibrahimpatnam.",
  library_labs:
    "Central Library, Computer Centres, ECE/EEE/Mechanical/Civil laboratories, and drawing halls.",
  source_url: INFRA_SOURCE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
};

export const GNI_GALLERY_ITEMS: CollegeGalleryItem[] = [
  {
    id: "gal-04-1",
    college_id: "col-04",
    image_url: "/images/gni/ece-2.webp",
    caption: "GNIT Block-D — Department of Computer Science & Engineering",
    category: "Campus & Academic Blocks",
    source_url: INFRA_SOURCE,
    source_label: "GNIT Official Infrastructure",
    sort_order: 1,
  },
  {
    id: "gal-04-2",
    college_id: "col-04",
    image_url: "/images/gni/annual-1.webp",
    caption: "Annual Day Celebrations — Academic Topper Felicitation",
    category: "Events & Student Life",
    source_url: "https://www.gnithyd.ac.in/annual-day.php",
    source_label: "GNIT Official Annual Day",
    sort_order: 2,
  },
  {
    id: "gal-04-3",
    college_id: "col-04",
    image_url: "/images/gni/annual-2.webp",
    caption: "Annual Day Celebrations — Student Merit Award",
    category: "Events & Student Life",
    source_url: "https://www.gnithyd.ac.in/annual-day.php",
    source_label: "GNIT Official Annual Day",
    sort_order: 3,
  },
  {
    id: "gal-04-4",
    college_id: "col-04",
    image_url: "/images/gni/annual-4.webp",
    caption: "Annual Day Celebrations — Faculty & Leadership Recognition",
    category: "Events & Student Life",
    source_url: "https://www.gnithyd.ac.in/annual-day.php",
    source_label: "GNIT Official Annual Day",
    sort_order: 4,
  },
];

export const GNI_VIDEO_ITEMS: CollegeVideoItem[] = [
  {
    id: "vid-04-1",
    college_id: "col-04",
    youtube_id: "-Yt1K_Gm9QM",
    youtube_url: "https://www.youtube.com/watch?v=-Yt1K_Gm9QM",
    title: "Guru Nanak Institutions Hyderabad — Official Campus Introduction",
    category: "Complete Campus Tour",
    description:
      "Official introduction to Guru Nanak Institutions (GNIT & GNITC) in Ibrahimpatnam, Hyderabad.",
    source_url: YT_CHANNEL,
    source_label: "Guru Nanak Institutions Official YouTube",
    sort_order: 1,
  },
];

export const GNI_COLLEGE_RECORD: CollegeRecord = {
  id: "col-04",
  slug: "guru-nanak-institutions",
  name: "Guru Nanak Institutions",
  location: "Ibrahimpatnam, Ranga Reddy District, Hyderabad, Telangana – 501506",
  institution_type: "AICTE Approved · JNTUH Affiliated Autonomous Institutions (GNIT & GNITC)",
  logo_url: "/images/gni/logo.webp",
  campus_image_url: "/images/gni/ece-2.webp",
  short_description:
    "100-acre engineering education group in Ibrahimpatnam, Hyderabad comprising Guru Nanak Institute of Technology (GNIT) and Guru Nanak Institutions Technical Campus (GNITC), offering JNTUH-affiliated autonomous B.Tech programmes.",
  about_text:
    "Spread across 100 acres with 5,00,000 sq. ft. of built-up area at Ibrahimpatnam, Hyderabad, Guru Nanak Institutions encompasses two autonomous engineering institutions—Guru Nanak Institute of Technology (GNIT, NAAC A+ & NBA accredited) and Guru Nanak Institutions Technical Campus (GNITC)—both approved by AICTE, New Delhi and affiliated to Jawaharlal Nehru Technological University Hyderabad (JNTUH).",
  affiliation_accreditation:
    "AICTE Approved | JNTUH Affiliated | Autonomous | NAAC A+ & NBA Accredited (eligible programmes)",
  placement_info:
    "Dedicated Training & Placement Cell & Industry-Institute Interaction Cell organizing HR Meets, technical bootcamps, and campus recruitment drives.",
  contact_email: "admissions@gnithyd.ac.in",
  contact_phone: "+91 80082 95550",
  website_url: OFFICIAL_SITE,
  address:
    "Ibrahimpatnam, Ranga Reddy District, Hyderabad, Telangana – 501506, India",
  source_url: OFFICIAL_SITE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
  is_featured: true,
  status: "published",
  updated_at: VERIFIED_DATE,
  university_details: {
    established_year: "2001 (GNIT) | Autonomous Group",
    founder_management: "Guru Nanak Educational Society, Hyderabad",
    campus_area: "100 Acres · 5,00,000 sq. ft. Built-Up Area",
    vision_mission:
      "To nurture globally nourished industrial techies through academic excellence, hands-on laboratories, industry interaction, and holistic student development.",
    milestones: [
      "100-acre integrated campus in Ibrahimpatnam, Ranga Reddy District, Hyderabad.",
      "Two autonomous JNTUH-affiliated institutions: GNIT and GNITC.",
      "NAAC A+ & NBA accreditation for eligible engineering programmes.",
      "Dedicated Industry-Institute Interaction Cell, Startup Hub, and HR Meets.",
    ],
    schools: GNI_SCHOOLS,
    hostel_fees_detail:
      "Separate Boys' & Girls' on-campus hostels with mess facilities. Hostel and transportation fees are separate from annual B.Tech tuition.",
    mess_transport_detail:
      "Hygienic mess/dining and dedicated college bus fleet across Hyderabad.",
    placements: {
      year: "2025–26",
      highest_international: "Contact Placement Cell",
      highest_domestic: "Group-Level Campus Recruitment Drives",
      average_package: "Industry-Institute Interaction Cell",
      recruiters_count: "HR Meet & Corporate Partners",
      top_recruiters: ["IT & Software Services", "Core Engineering Firms"],
      career_support:
        "Training & Placement Cell conducts HR Meets, technical bootcamps, and interview preparation across GNIT and GNITC—without guaranteeing employment.",
      source_note: "Verified against gnithyd.ac.in official disclosures.",
    },
    facilities_detail: [
      {
        title: "100-Acre Campus & 5,00,000 sq. ft. Infrastructure",
        description: "Spacious academic blocks, seminar halls, and administrative buildings.",
      },
      {
        title: "Computer Centres & Emerging Tech Labs",
        description: "Dedicated labs for CSE, AI & ML, Data Science, Cyber Security, and IT.",
      },
      {
        title: "Core Engineering Workshops",
        description: "ECE, EEE, Mechanical, Civil laboratories, and drawing halls.",
      },
      {
        title: "Central Library & Digital Resources",
        description: "Well-equipped technical library and reading spaces.",
      },
      {
        title: "Indoor & Outdoor Sports",
        description: "Sports grounds and indoor games facilities for student recreation.",
      },
      {
        title: "Hostels & Hyderabad Transport",
        description: "On-campus hostels and bus routes connecting Hyderabad.",
      },
    ],
    grievance_antiragging: {
      grm_info: "Dedicated Anti-Ragging & Student Grievance Committee.",
      helpline: "+91 80082 95550",
      email: "admissions@gnithyd.ac.in",
      anti_ragging_chair: "GNI Anti-Ragging Committee",
    },
    research_collaborations:
      "Research & Development Consultancy, Startup Hub, and Industry-Institute Interaction Cell.",
    faqs: [
      {
        question: "What is the difference between GNIT and GNITC?",
        answer:
          "Both Guru Nanak Institute of Technology (GNIT) and Guru Nanak Institutions Technical Campus (GNITC) are autonomous, AICTE-approved, JNTUH-affiliated institutions located on the 100-acre Ibrahimpatnam campus. Each has its own verified B.Tech branch intake.",
      },
      {
        question: "Does Guru Nanak Institutions offer BCA?",
        answer:
          "Current official GNIT course & intake disclosures list B.Tech, M.Tech, and MBA programmes. On this platform, only verified B.Tech programmes are displayed.",
      },
    ],
    services_matrix: [],
  },
};
