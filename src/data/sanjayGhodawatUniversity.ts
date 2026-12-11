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
const OFFICIAL_SITE = "https://www.sguk.ac.in/";
const PROGRAMS_SOURCE = "https://www.sguk.ac.in/programs-university";
const GALLERY_SOURCE = "https://www.sguk.ac.in/sgu-photo-gallery";
const YT_CHANNEL = "https://www.youtube.com/@sguniversity7645";

export const SGU_SCHOOLS: AcademicSchoolRecord[] = [
  {
    id: "sch-05-set",
    college_id: "col-05",
    name: "School of Engineering & Technology (B.Tech)",
    short_name: "B.TECH",
    overview:
      "Offering UGC-recognized, industry-aligned B.Tech programmes across Computer Science & Engineering, AI & ML, AI & Data Science, Robotics Process Automation, Electronics & Communication, Aeronautical, and Civil Engineering.",
    departments: [
      "Computer Science & Engineering",
      "Artificial Intelligence & Machine Learning (AI & ML)",
      "Artificial Intelligence & Data Science (AI & DS)",
      "Robotics Process Automation",
      "Electronics & Communication Engineering",
      "Aeronautical Engineering",
      "Civil Engineering",
    ],
    leadership: "Dean & Faculty of Science & Technology, SGU Kolhapur",
    facilities: [
      "A Block & B Block Engineering Wings",
      "Centres of Excellence & Product Development Centre",
      "Computational Facilities & AI Labs",
      "Knowledge Research Center (Central Library)",
    ],
    laboratories: [
      "AI, Machine Learning & Data Science Computing Labs",
      "Robotics Process Automation & Mechatronics Lab",
      "Aeronautical & Structural Engineering Labs",
      "Electronics & Communication Systems Lab",
    ],
    research_activities:
      "Research & Development Cell, Patents & Innovations Cell, and Centre of Excellence.",
    career_scope:
      "Software Engineer, AI/ML Engineer, Data Scientist, RPA Developer, Aerospace Engineer, ECE & Civil Engineer.",
    source_url: PROGRAMS_SOURCE,
  },
  {
    id: "sch-05-sca",
    college_id: "col-05",
    name: "School of Computer Applications (BCA)",
    short_name: "BCA",
    overview:
      "Dedicated School of Computer Applications delivering the BCA (Hons.) programme with modern computational facilities, software development labs, and SGU Finishing School career readiness.",
    departments: ["Department of Computer Applications"],
    leadership: "Head & Faculty of Computer Applications, SGU Kolhapur",
    facilities: [
      "Dedicated Computational Facilities",
      "SGU Finishing School",
      "Knowledge Research Center",
    ],
    laboratories: [
      "Software Engineering & Full Stack Lab",
      "Database & Cloud Computing Lab",
    ],
    research_activities:
      "Applied software engineering, web & cloud computing, and industry projects.",
    career_scope:
      "Software Developer, Web Developer, Systems Analyst, and IT Support Specialist.",
    source_url: PROGRAMS_SOURCE,
  },
];

interface SguCourseSpec {
  id: string;
  schoolId: string;
  schoolName: string;
  department: string;
  title: string;
  degree: "B.Tech" | "BCA";
  specialization: string;
  duration: string;
  eligibility: string;
  annualFee: number;
  subjects: string;
  careers: string;
}

const SGU_COURSE_SPECS: SguCourseSpec[] = [
  {
    id: "crs-05-btech-cse",
    schoolId: "sch-05-set",
    schoolName: "School of Engineering & Technology (B.Tech)",
    department: "Computer Science & Engineering",
    title: "B.Tech Computer Science and Engineering",
    degree: "B.Tech",
    specialization: "Computer Science & Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility:
      "10+2 with Physics & Mathematics + Chemistry/Biotechnology/Biology/Technical Vocational (min. 45% marks; 40% reserved) and valid MHT-CET / JEE Main score.",
    annualFee: 175000,
    subjects: "Data Structures, Algorithms, OS, DBMS, Computer Networks, Cloud & Software Engineering.",
    careers: "Software Engineer, Full Stack Developer, Cloud Architect.",
  },
  {
    id: "crs-05-btech-aiml",
    schoolId: "sch-05-set",
    schoolName: "School of Engineering & Technology (B.Tech)",
    department: "Computer Science & Engineering",
    title: "B.Tech Artificial Intelligence and Machine Learning",
    degree: "B.Tech",
    specialization: "Artificial Intelligence & Machine Learning",
    duration: "4 Years (8 Semesters)",
    eligibility:
      "10+2 with Physics & Mathematics + Chemistry/Biotechnology/Biology/Technical Vocational (min. 45% marks; 40% reserved) and valid MHT-CET / JEE Main score.",
    annualFee: 175000,
    subjects: "Machine Learning, Deep Learning, Neural Networks, Computer Vision & NLP.",
    careers: "AI/ML Engineer, Applied Data Scientist, AI Developer.",
  },
  {
    id: "crs-05-btech-aids",
    schoolId: "sch-05-set",
    schoolName: "School of Engineering & Technology (B.Tech)",
    department: "Computer Science & Engineering",
    title: "B.Tech Artificial Intelligence and Data Science",
    degree: "B.Tech",
    specialization: "Artificial Intelligence & Data Science",
    duration: "4 Years (8 Semesters)",
    eligibility:
      "10+2 with Physics & Mathematics + Chemistry/Biotechnology/Biology/Technical Vocational (min. 45% marks; 40% reserved) and valid MHT-CET / JEE Main score.",
    annualFee: 242500,
    subjects: "Statistical Modelling, Big Data Analytics, Deep Learning, Data Mining & Visualization.",
    careers: "Data Scientist, Big Data Engineer, Business Intelligence Analyst.",
  },
  {
    id: "crs-05-btech-rpa",
    schoolId: "sch-05-set",
    schoolName: "School of Engineering & Technology (B.Tech)",
    department: "Engineering & Automation",
    title: "B.Tech Robotics Process Automation",
    degree: "B.Tech",
    specialization: "Robotics Process Automation (RPA)",
    duration: "4 Years (8 Semesters)",
    eligibility:
      "10+2 with Physics & Mathematics + Chemistry/Biotechnology/Biology/Technical Vocational (min. 45% marks; 40% reserved) and valid MHT-CET / JEE Main score.",
    annualFee: 192500,
    subjects: "Robotic Process Automation, Intelligent Workflows, Industrial Automation & AI.",
    careers: "RPA Developer, Automation Architect, Process Intelligence Engineer.",
  },
  {
    id: "crs-05-btech-aero",
    schoolId: "sch-05-set",
    schoolName: "School of Engineering & Technology (B.Tech)",
    department: "Aeronautical Engineering",
    title: "B.Tech Aeronautical Engineering",
    degree: "B.Tech",
    specialization: "Aeronautical Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility:
      "10+2 with Physics & Mathematics + Chemistry/Biotechnology/Biology/Technical Vocational (min. 45% marks; 40% reserved) and valid MHT-CET / JEE Main score.",
    annualFee: 165000,
    subjects: "Aerodynamics, Aircraft Structures, Propulsion, Flight Mechanics & Avionics.",
    careers: "Aeronautical Engineer, Aerospace Design Engineer, Aviation Systems Specialist.",
  },
  {
    id: "crs-05-btech-ece",
    schoolId: "sch-05-set",
    schoolName: "School of Engineering & Technology (B.Tech)",
    department: "Electronics & Communication Engineering",
    title: "B.Tech Electronics and Communication Engineering",
    degree: "B.Tech",
    specialization: "Electronics & Communication Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility:
      "10+2 with Physics & Mathematics + Chemistry/Biotechnology/Biology/Technical Vocational (min. 45% marks; 40% reserved) and valid MHT-CET / JEE Main score.",
    annualFee: 165000,
    subjects: "Analog & Digital Electronics, VLSI, Embedded Systems & Signal Processing.",
    careers: "VLSI Design Engineer, Embedded Systems Developer, Telecom Engineer.",
  },
  {
    id: "crs-05-btech-civil",
    schoolId: "sch-05-set",
    schoolName: "School of Engineering & Technology (B.Tech)",
    department: "Civil Engineering",
    title: "B.Tech Civil Engineering",
    degree: "B.Tech",
    specialization: "Civil Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility:
      "10+2 with Physics & Mathematics + Chemistry/Biotechnology/Biology/Technical Vocational (min. 45% marks; 40% reserved) and valid MHT-CET / JEE Main score.",
    annualFee: 150000,
    subjects: "Structural Analysis, Geotechnical Engineering, Surveying, Transportation & CAD.",
    careers: "Structural Engineer, Infrastructure Project Manager, Site Engineer.",
  },
  {
    id: "crs-05-bca-hons",
    schoolId: "sch-05-sca",
    schoolName: "School of Computer Applications (BCA)",
    department: "Department of Computer Applications",
    title: "BCA (Hons.) – Bachelor of Computer Applications",
    degree: "BCA",
    specialization: "Computer Applications (Honours)",
    duration: "3 Years (6 Semesters) / Honours Track",
    eligibility: "Passed 10+2 or equivalent examination from a recognized board.",
    annualFee: 60000,
    subjects: "Programming in C/Java/Python, Web Technologies, DBMS, Software Engineering & Cloud.",
    careers: "Software Developer, Web Developer, System Analyst, QA Engineer.",
  },
];

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const SGU_COURSES: CourseRecord[] = SGU_COURSE_SPECS.map((spec) => ({
  id: spec.id,
  college_id: "col-05",
  school_id: spec.schoolId,
  school_name: spec.schoolName,
  department: spec.department,
  title: spec.title,
  degree_level: spec.degree,
  specialization: spec.specialization,
  duration: spec.duration,
  eligibility: spec.eligibility,
  required_subjects: spec.subjects,
  curriculum_highlights: spec.subjects,
  career_opportunities: spec.careers,
  internship_opportunities:
    "Training & Placement Cell industry internships and SGU Finishing School.",
  academic_year: "2026–27",
  source_url: PROGRAMS_SOURCE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const SGU_COURSE_FEES: CourseFeeRecord[] = SGU_COURSE_SPECS.map(
  (spec) => ({
    id: spec.id.replace("crs-", "fee-"),
    course_id: spec.id,
    tuition_fee: inr.format(spec.annualFee),
    fee_period: "Per Year (incl. ₹5,000 Exam Fee)",
    annual_fee: `${inr.format(spec.annualFee)} / year`,
    additional_fees_note:
      "Includes published first-year tuition + ₹5,000 exam fee. Hostel, mess, and registration charges are separate.",
    academic_year: "2026–27",
    source_url: OFFICIAL_SITE,
    verification_status: "Verified",
    last_verified_date: VERIFIED_DATE,
  })
);

export const SGU_ADMISSION_RECORD: AdmissionRecord = {
  id: "adm-05",
  college_id: "col-05",
  admission_process:
    "1. Submit an enquiry on MYRA for B.Tech or BCA eligibility screening. 2. Verify 10+2 marks and MHT-CET / JEE Main score (for B.Tech). 3. Complete document verification and counselling with MYRA. 4. Confirm admission for AY 2026–27.",
  important_dates: "AY 2026–27 B.Tech & BCA Admissions Open",
  required_documents:
    "10th & 12th Mark Sheets, MHT-CET / JEE Main Scorecard (for B.Tech), Transfer & Migration Certificates, Aadhaar ID, Passport-size Photographs.",
  application_info:
    "All Sanjay Ghodawat University (SGU) enquiries on MYRA are handled directly by MYRA counsellors.",
  announcement_title: "Sanjay Ghodawat University (SGU), Kolhapur — 2026–27 Admissions",
  announcement_body:
    "Applications for B.Tech and BCA (Hons.) programmes at SGU Kolhapur are open for AY 2026–27.",
  announcement_expires_at: "2027-08-31",
  source_url: PROGRAMS_SOURCE,
  verification_status: "Verified",
  last_updated_date: VERIFIED_DATE,
};

export const SGU_FACILITIES_RECORD: FacilityRecord = {
  id: "fac-05",
  college_id: "col-05",
  campus_infrastructure:
    "Sprawling campus at Atigre, Kolhapur–Sangli Highway featuring A Block & B Block academic wings, Centres of Excellence, Product Development Center, and Knowledge Research Center.",
  hostel_availability:
    "On-campus residential hostels for boys and girls with dining, Wi-Fi, and 24x7 security (hostel charges separate from tuition).",
  transport_availability:
    "University bus connectivity across Kolhapur, Sangli, Ichalkaranji, and nearby corridors.",
  library_labs:
    "Knowledge Research Center (Central Library), Computational Facilities, and specialized Engineering & Robotics laboratories.",
  source_url: OFFICIAL_SITE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
};

export const SGU_GALLERY_ITEMS: CollegeGalleryItem[] = [
  {
    id: "gal-05-1",
    college_id: "col-05",
    image_url: "/images/sgu/campus.jpg",
    caption: "Sanjay Ghodawat University — A Block & B Block Campus, Kolhapur",
    category: "Campus & Buildings",
    source_url: OFFICIAL_SITE,
    source_label: "SGU Official Website",
    sort_order: 1,
  },
  {
    id: "gal-05-2",
    college_id: "col-05",
    image_url: "/images/sgu/tcs-students.jpg",
    caption: "SGU Training & Placement — TCS Selected Students",
    category: "Placements & Student Life",
    source_url: GALLERY_SOURCE,
    source_label: "SGU Official Photo Gallery",
    sort_order: 2,
  },
  {
    id: "gal-05-3",
    college_id: "col-05",
    image_url: "/images/sgu/selected-students.jpg",
    caption: "SGU Campus Placement & Student Achievement Celebration",
    category: "Placements & Student Life",
    source_url: GALLERY_SOURCE,
    source_label: "SGU Official Photo Gallery",
    sort_order: 3,
  },
];

export const SGU_VIDEO_ITEMS: CollegeVideoItem[] = [
  {
    id: "vid-05-1",
    college_id: "col-05",
    youtube_id: "v4G_a-R0Q48",
    youtube_url: "https://www.youtube.com/watch?v=v4G_a-R0Q48",
    title: "Sanjay Ghodawat University — Official Campus Showcase",
    category: "Complete Campus Tour",
    description:
      "Official video showcase of Sanjay Ghodawat University, Atigre, Kolhapur.",
    source_url: YT_CHANNEL,
    source_label: "SGU Official YouTube",
    sort_order: 1,
  },
  {
    id: "vid-05-2",
    college_id: "col-05",
    youtube_id: "nZw7F0WmiEQ",
    youtube_url: "https://www.youtube.com/watch?v=nZw7F0WmiEQ",
    title: "Life & Academics at Sanjay Ghodawat University",
    category: "Student Life",
    description:
      "Explore student life, academic facilities, and campus culture at SGU Kolhapur.",
    source_url: YT_CHANNEL,
    source_label: "SGU Official YouTube",
    sort_order: 2,
  },
];

export const SGU_COLLEGE_RECORD: CollegeRecord = {
  id: "col-05",
  slug: "sanjay-ghodawat-university",
  name: "Sanjay Ghodawat University",
  location: "Atigre, Kolhapur–Sangli Highway, Kolhapur, Maharashtra – 416118",
  institution_type: "UGC-Recognized State Private University",
  logo_url: "/images/sgu/logo.png",
  campus_image_url: "/images/sgu/campus.jpg",
  short_description:
    "UGC-recognized state private university in Kolhapur offering industry-aligned B.Tech and BCA (Hons.) programmes backed by Centres of Excellence, SGU Finishing School, and dedicated Training & Placement.",
  about_text:
    "Located at Atigre on the Kolhapur–Sangli Highway in Maharashtra, Sanjay Ghodawat University (SGU) is a UGC-recognized private university established under the Sanjay Ghodawat Group. SGU combines modern academic infrastructure (A Block & B Block), Centres of Excellence, a Product Development Center, and SGU Finishing School to prepare students for engineering and computing careers.",
  affiliation_accreditation:
    "UGC Recognized State Private University | Govt. of Maharashtra | NIRF Ranked",
  placement_info:
    "Dedicated Training & Placement Cell and SGU Finishing School supporting campus recruitment drives with leading IT and core engineering companies including TCS.",
  contact_email: "admissions@sguk.ac.in",
  contact_phone: "1800 31300 1566",
  website_url: OFFICIAL_SITE,
  address:
    "Atigre, Kolhapur–Sangli Highway, Taluka Hatkanangale, District Kolhapur, Maharashtra – 416118, India",
  source_url: OFFICIAL_SITE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
  is_featured: true,
  status: "published",
  updated_at: VERIFIED_DATE,
  university_details: {
    established_year: "2017 (Maharashtra Act)",
    founder_management: "Sanjay Ghodawat Group & Trust, Kolhapur",
    campus_area: "Atigre Campus, Kolhapur–Sangli Highway",
    vision_mission:
      "To foster academic excellence, research, innovation, and industry readiness through modern laboratories, Centres of Excellence, and holistic student development.",
    milestones: [
      "UGC-recognized State Private University in Kolhapur, Maharashtra.",
      "Dedicated Centres of Excellence, Product Development Center & Patents Cell.",
      "SGU Finishing School for career readiness, entrepreneurship & higher studies.",
      "Active Training & Placement Cell with campus drives including TCS.",
    ],
    schools: SGU_SCHOOLS,
    hostel_fees_detail:
      "Separate Boys' & Girls' on-campus hostels with mess facilities. Hostel charges are separate from annual B.Tech and BCA tuition fees.",
    mess_transport_detail:
      "Campus dining/mess and university bus routes across Kolhapur and Sangli.",
    placements: {
      year: "2025–26",
      highest_international: "Contact Training & Placement Cell",
      highest_domestic: "Active Campus Recruitment Drives (incl. TCS)",
      average_package: "SGU Finishing School & Placement Cell",
      recruiters_count: "Leading IT & Core Engineering Recruiters",
      top_recruiters: ["TCS", "IT & Core Engineering Partners"],
      career_support:
        "Training & Placement Cell and SGU Finishing School provide technical upskilling, mock interviews, and industry visits—without guaranteeing employment.",
      source_note: "Verified against sguk.ac.in official disclosures.",
    },
    facilities_detail: [
      {
        title: "A Block & B Block Academic Wings",
        description: "Modern classrooms, seminar halls, and administrative blocks.",
      },
      {
        title: "Computational & AI Laboratories",
        description: "Dedicated labs for CSE, AI & ML, AI & DS, RPA, and BCA.",
      },
      {
        title: "Engineering & Aeronautical Labs",
        description: "Specialized Aeronautical, ECE, and Civil engineering laboratories.",
      },
      {
        title: "Knowledge Research Center",
        description: "Central library with print books, digital journals, and study spaces.",
      },
      {
        title: "Hostels, Sports & Medical Aid",
        description: "On-campus residential hostels, sports grounds, and medical facilities.",
      },
      {
        title: "SGU Finishing School",
        description: "Dedicated career, entrepreneurship, and higher-studies mentorship.",
      },
    ],
    grievance_antiragging: {
      grm_info: "Student Grievance Redressal Committee (SGRC) & Anti-Ragging Committee.",
      helpline: "1800 31300 1566",
      email: "admissions@sguk.ac.in",
      anti_ragging_chair: "SGU Anti-Ragging Committee",
    },
    research_collaborations:
      "Research & Development Cell, Patents & Innovations Cell, and Product Development Center.",
    faqs: [
      {
        question: "Which B.Tech and BCA programmes are offered at SGU Kolhapur?",
        answer:
          "SGU offers B.Tech in Computer Science & Engineering, AI & ML, AI & Data Science, Robotics Process Automation, Aeronautical Engineering, Electronics & Communication Engineering, and Civil Engineering, plus BCA (Hons.).",
      },
      {
        question: "Are hostel fees included in the published B.Tech or BCA tuition fees?",
        answer:
          "No. Published first-year fees (including ₹5,000 exam fee) cover academics only. Hostel, mess, and transport charges are separate.",
      },
    ],
    services_matrix: [],
  },
};
