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
const SOURCE_URL = "https://www.sapthagiri.edu.in/";

export const SAPTHAGIRI_SCHOOLS: AcademicSchoolRecord[] = [
  {
    id: "sch-11-cse",
    college_id: "col-11",
    name: "Computing & Information Sciences",
    short_name: "CSE & ISE",
    overview:
      "VTU-affiliated Computer Science & Engineering and Information Science & Engineering departments offering undergraduate B.E. and postgraduate M.Tech (CSE) programmes.",
    departments: [
      "Department of Computer Science & Engineering",
      "Department of Information Science & Engineering",
    ],
    leadership: "Heads of Department, CSE & ISE",
    facilities: [
      "High-Speed Computing & Programming Labs",
      "Project & Research Innovation Centre",
      "Departmental Seminar Halls",
    ],
    laboratories: [
      "Algorithms, Data Structures & OS Lab",
      "Database, Cloud & Web Engineering Lab",
      "AI, Machine Learning & Data Analytics Lab",
    ],
    research_activities:
      "Funded R&D projects, international conferences (ICGCP), and IEEE/CSI student technical chapters.",
    career_scope:
      "Software Engineer, Full Stack Developer, Systems Architect, Data Analyst, Cloud Engineer.",
    source_url: SOURCE_URL,
  },
  {
    id: "sch-11-ece",
    college_id: "col-11",
    name: "Electronics, Electrical & Core Engineering",
    short_name: "ECE, EEE, Mech & Civil",
    overview:
      "Offers B.E. programmes in Electronics & Communication, Electrical & Electronics, Mechanical, and Civil Engineering, plus M.Tech in VLSI Design & Embedded Systems.",
    departments: [
      "Department of Electronics & Communication Engineering",
      "Department of Electrical & Electronics Engineering",
      "Department of Mechanical Engineering",
      "Department of Civil Engineering",
    ],
    leadership: "Heads of Core Engineering Departments",
    facilities: [
      "VLSI & Embedded Systems Laboratories",
      "Power Electronics & Machines Lab",
      "CAD/CAM, Metrology & Material Testing Labs",
    ],
    laboratories: [
      "VLSI Design & Embedded Systems Lab",
      "High Voltage & Power Systems Lab",
      "Fluid Mechanics, Heat Transfer & Concrete Testing Labs",
    ],
    research_activities:
      "VTU-recognized research centres, consultancy testing, and industry-sponsored student projects.",
    career_scope:
      "VLSI Design Engineer, Embedded Systems Developer, Power Systems Engineer, Mechanical & Structural Engineer.",
    source_url: SOURCE_URL,
  },
  {
    id: "sch-11-bt",
    college_id: "col-11",
    name: "Biotechnology & Basic Sciences",
    short_name: "Biotechnology & Sciences",
    overview:
      "Offers B.E. in Biotechnology Engineering supported by Physics, Chemistry, and Mathematics foundational science departments and active R&D laboratories.",
    departments: [
      "Department of Biotechnology Engineering",
      "Department of Physics, Chemistry & Mathematics",
    ],
    leadership: "Head of Biotechnology & Basic Sciences",
    facilities: [
      "Bioprocess & Genetic Engineering Labs",
      "Microbiology & Molecular Biology Labs",
      "Applied Physics & Chemistry Labs",
    ],
    laboratories: [
      "Bioprocess Engineering & Downstream Lab",
      "Bioinformatics & Molecular Biology Lab",
    ],
    research_activities:
      "Biotech R&D, conference publications, and life-sciences industry collaborations.",
    career_scope:
      "Bioprocess Engineer, Bioinformatics Analyst, Clinical Research Associate, Quality Assurance Engineer.",
    source_url: SOURCE_URL,
  },
];

interface SapCourseInput {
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

const SAPTHAGIRI_COURSE_INPUTS: SapCourseInput[] = [
  {
    id: "crs-11-be-cse",
    schoolId: "sch-11-cse",
    schoolName: "Computing & Information Sciences",
    title: "B.E. Computer Science & Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Software Systems, Algorithms, AI & Cloud Computing",
    duration: "4 Years (8 Semesters)",
    eligibility: "Pass in 2nd PUC / 12th Standard with English, securing min. 45% aggregate (40% for reserved categories) in Physics, Mathematics & Chemistry/Biotech/Biology/CS/Electronics.",
    entranceExam: "KCET (Code: E108) / COMEDK (Code: E116) / Management Quota",
    tuitionFee: "As per KEA (KCET) / COMEDK / Institutional Management Quota norms. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Software Engineer, Systems Developer, Cloud & AI Engineer.",
  },
  {
    id: "crs-11-be-ise",
    schoolId: "sch-11-cse",
    schoolName: "Computing & Information Sciences",
    title: "B.E. Information Science & Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Information Systems, Data Engineering & Enterprise Computing",
    duration: "4 Years (8 Semesters)",
    eligibility: "2nd PUC / 12th Standard with Physics, Mathematics & optional science/CS subject (min. 45% aggregate; 40% reserved).",
    entranceExam: "KCET (Code: E108) / COMEDK (Code: E116) / Management Quota",
    tuitionFee: "As per KEA (KCET) / COMEDK / Institutional Management Quota norms. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Information Systems Analyst, Full Stack Developer, Database Engineer.",
  },
  {
    id: "crs-11-be-ece",
    schoolId: "sch-11-ece",
    schoolName: "Electronics, Electrical & Core Engineering",
    title: "B.E. Electronics & Communication Engineering",
    degreeLevel: "Undergraduate",
    specialization: "VLSI, Embedded Systems, Signal Processing & Telecom",
    duration: "4 Years (8 Semesters)",
    eligibility: "2nd PUC / 12th Standard with Physics, Mathematics & optional science/electronics subject (min. 45% aggregate).",
    entranceExam: "KCET (Code: E108) / COMEDK (Code: E116) / Management Quota",
    tuitionFee: "As per KEA (KCET) / COMEDK / Institutional Management Quota norms. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Embedded Engineer, VLSI Design Engineer, Telecom Engineer.",
  },
  {
    id: "crs-11-be-eee",
    schoolId: "sch-11-ece",
    schoolName: "Electronics, Electrical & Core Engineering",
    title: "B.E. Electrical & Electronics Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Power Systems, Control Engineering & Renewable Energy",
    duration: "4 Years (8 Semesters)",
    eligibility: "2nd PUC / 12th Standard with Physics, Mathematics & optional science subject (min. 45% aggregate).",
    entranceExam: "KCET (Code: E108) / COMEDK (Code: E116) / Management Quota",
    tuitionFee: "As per KEA (KCET) / COMEDK / Institutional Management Quota norms. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Electrical Engineer, Power Grid Analyst, Automation Specialist.",
  },
  {
    id: "crs-11-be-mech",
    schoolId: "sch-11-ece",
    schoolName: "Electronics, Electrical & Core Engineering",
    title: "B.E. Mechanical Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Design, Thermal Engineering, Manufacturing & Robotics",
    duration: "4 Years (8 Semesters)",
    eligibility: "2nd PUC / 12th Standard with Physics, Mathematics & optional science subject (min. 45% aggregate).",
    entranceExam: "KCET (Code: E108) / COMEDK (Code: E116) / Management Quota",
    tuitionFee: "As per KEA (KCET) / COMEDK / Institutional Management Quota norms. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Mechanical Design Engineer, Automotive Engineer, Manufacturing Lead.",
  },
  {
    id: "crs-11-be-civil",
    schoolId: "sch-11-ece",
    schoolName: "Electronics, Electrical & Core Engineering",
    title: "B.E. Civil Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Structural Design, Geotechnical & Sustainable Infrastructure",
    duration: "4 Years (8 Semesters)",
    eligibility: "2nd PUC / 12th Standard with Physics, Mathematics & optional science subject (min. 45% aggregate).",
    entranceExam: "KCET (Code: E108) / COMEDK (Code: E116) / Management Quota",
    tuitionFee: "As per KEA (KCET) / COMEDK / Institutional Management Quota norms. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Structural Engineer, Urban Infrastructure Planner, Project Engineer.",
  },
  {
    id: "crs-11-be-bt",
    schoolId: "sch-11-bt",
    schoolName: "Biotechnology & Basic Sciences",
    title: "B.E. Biotechnology Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Bioprocess Engineering, Genetics & Bioinformatics",
    duration: "4 Years (8 Semesters)",
    eligibility: "2nd PUC / 12th Standard with Physics, Mathematics & Biology/Biotechnology/Chemistry (min. 45% aggregate).",
    entranceExam: "KCET (Code: E108) / COMEDK (Code: E116) / Management Quota",
    tuitionFee: "As per KEA (KCET) / COMEDK / Institutional Management Quota norms. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Bioprocess Engineer, Bioinformatics Analyst, R&D Associate.",
  },
  {
    id: "crs-11-mtech-cse",
    schoolId: "sch-11-cse",
    schoolName: "Computing & Information Sciences",
    title: "M.Tech Computer Science & Engineering",
    degreeLevel: "Postgraduate",
    specialization: "Advanced Computing, Algorithms & Research",
    duration: "2 Years (4 Semesters / 24 Months)",
    eligibility: "B.E. / B.Tech in relevant field from VTU or recognized university with min. 50% aggregate marks (45% for reserved categories).",
    entranceExam: "PGCET / GATE / Institutional Screening",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Senior R&D Engineer, Systems Architect, Technical Lead.",
  },
  {
    id: "crs-11-mtech-vlsi",
    schoolId: "sch-11-ece",
    schoolName: "Electronics, Electrical & Core Engineering",
    title: "M.Tech VLSI Design & Embedded Systems",
    degreeLevel: "Postgraduate",
    specialization: "ASIC/FPGA Design, Embedded Firmware & SoC Architecture",
    duration: "2 Years (4 Semesters / 24 Months)",
    eligibility: "B.E. / B.Tech in ECE/EEE/TE/CS or equivalent with min. 50% aggregate marks.",
    entranceExam: "PGCET / GATE / Institutional Screening",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "VLSI Physical Design Engineer, Embedded Firmware Architect, Hardware Verification Engineer.",
  },
];

export const SAPTHAGIRI_COURSES: CourseRecord[] = SAPTHAGIRI_COURSE_INPUTS.map((c) => ({
  id: c.id,
  college_id: "col-11",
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
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const SAPTHAGIRI_COURSE_FEES: CourseFeeRecord[] = SAPTHAGIRI_COURSE_INPUTS.map((c) => ({
  id: `fee-${c.id}`,
  course_id: c.id,
  tuition_fee: c.tuitionFee,
  fee_period: c.feePeriod,
  additional_fees_note:
    "VTU university registration, examination, and hostel/transport fees apply separately as per quota and institutional norms.",
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const SAPTHAGIRI_ADMISSION_RECORD: AdmissionRecord = {
  id: "adm-11",
  college_id: "col-11",
  admission_process:
    "Admissions to Sapthagiri College of Engineering (verified match for the requested Sathagiri Bangalore) are conducted through KCET (Code: E108), COMEDK (Code: E116), PGCET/GATE (for M.Tech), and Management Quota. MYRA Educational Services provides end-to-end counselling, rank/eligibility assessment, and admission assistance.",
  important_dates:
    "2026–27 academic cycle admissions open. Contact MYRA for KEA/COMEDK counselling and Management Quota timelines.",
  required_documents:
    "10th & 12th / 2nd PUC Marks Cards; KCET / COMEDK / PGCET / GATE Rank Card & Allotment Order (if applicable); Transfer & Migration Certificate; Study & Conduct Certificate; Aadhaar & Passport Photographs.",
  application_info:
    "Connect with MYRA Educational Services for KCET (E108), COMEDK (E116), and Management Quota admission guidance.",
  announcement_title: "2026–27 B.E. & M.Tech Admissions Open via MYRA",
  announcement_body:
    "Admissions open for VTU-affiliated B.E. and M.Tech programmes at Sapthagiri College of Engineering, Bengaluru.",
  announcement_expires_at: null,
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_updated_date: VERIFIED_DATE,
};

export const SAPTHAGIRI_FACILITIES_RECORD: FacilityRecord = {
  id: "fac-11",
  college_id: "col-11",
  campus_infrastructure:
    "Bengaluru campus on Hesaraghatta Main Road with indoor/outdoor sports facilities, Sankalp technical fest, NSS, IEEE chapters, and cultural symposia.",
  hostel_availability:
    "On-campus hostel accommodation for 270 boys and 150 girls with experienced wardens, student-coordinated hygienic kitchen, and nearby indoor/outdoor sports.",
  transport_availability:
    "Located on Hesaraghatta Main Road, Chikkasandra, Bengaluru with accessible city bus and college transport connectivity.",
  library_labs:
    "Library & Information Centre with engineering textbooks, IEEE journals, and digital access; departmental laboratories across CSE, ISE, ECE (VLSI/Embedded), EEE, Mechanical, Civil, and Biotechnology.",
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
};

export const SAPTHAGIRI_GALLERY_ITEMS: CollegeGalleryItem[] = [
  {
    id: "gal-11-1",
    college_id: "col-11",
    image_url: "/images/sapthagiri/campus-hero.jpg",
    caption: "Sapthagiri College of Engineering Campus, Bengaluru",
    category: "Main Campus",
    source_url: SOURCE_URL,
    source_label: "Sapthagiri College of Engineering Official",
    sort_order: 1,
  },
  {
    id: "gal-11-2",
    college_id: "col-11",
    image_url: "/images/sapthagiri/campus-2.jpg",
    caption: "Academic Building & Engineering Blocks",
    category: "Academic Blocks",
    source_url: SOURCE_URL,
    source_label: "Sapthagiri College of Engineering Official",
    sort_order: 2,
  },
  {
    id: "gal-11-3",
    college_id: "col-11",
    image_url: "/images/sapthagiri/campus-3.jpg",
    caption: "Campus Infrastructure & Student Facilities",
    category: "Campus Infrastructure",
    source_url: SOURCE_URL,
    source_label: "Sapthagiri College of Engineering Official",
    sort_order: 3,
  },
  {
    id: "gal-11-4",
    college_id: "col-11",
    image_url: "/images/sapthagiri/gallery-1.jpg",
    caption: "Student Activities & Technical Events",
    category: "Student Life",
    source_url: SOURCE_URL,
    source_label: "Sapthagiri College of Engineering Official",
    sort_order: 4,
  },
  {
    id: "gal-11-5",
    college_id: "col-11",
    image_url: "/images/sapthagiri/gallery-2.jpg",
    caption: "Workshops, Seminars & Campus Life",
    category: "Events & Activities",
    source_url: SOURCE_URL,
    source_label: "Sapthagiri College of Engineering Official",
    sort_order: 5,
  },
  {
    id: "gal-11-6",
    college_id: "col-11",
    image_url: "/images/sapthagiri/gallery-3.jpg",
    caption: "Campus Celebrations & Cultural Symposia",
    category: "Events & Activities",
    source_url: SOURCE_URL,
    source_label: "Sapthagiri College of Engineering Official",
    sort_order: 6,
  },
];

export const SAPTHAGIRI_VIDEO_ITEMS: CollegeVideoItem[] = [];

export const SAPTHAGIRI_COLLEGE_RECORD: CollegeRecord = {
  id: "col-11",
  slug: "sapthagiri-college-of-engineering",
  name: "Sapthagiri College of Engineering",
  location: "Bengaluru, Karnataka, India",
  institution_type: "AICTE Approved · VTU Affiliated Engineering College (NAAC 'A')",
  logo_url: "/images/sapthagiri/logo.png",
  campus_image_url: "/images/sapthagiri/campus-hero.jpg",
  short_description:
    "NAAC 'A' accredited and ISO 9001:2015 certified engineering college on Hesaraghatta Main Road, Bengaluru, affiliated with VTU Belagavi and approved by AICTE, offering B.E. and M.Tech programmes.",
  about_text:
    "Sapthagiri College of Engineering (SCE), Bengaluru—verified as the intended institution for 'Sathagiri Bangalore'—is an AICTE-approved, Visvesvaraya Technological University (VTU) affiliated engineering institution located at Chikkasandra, Hesaraghatta Main Road, Bengaluru. Accredited with NAAC 'A' grade and certified to ISO 9001:2015 and ISO 14001:2015 standards, SCE offers 7 undergraduate B.E. branches and 2 postgraduate M.Tech programmes backed by dedicated R&D centres and a structured HRD placement cell.",
  affiliation_accreditation:
    "Affiliated to VTU Belagavi | Approved by AICTE New Delhi | NAAC 'A' Grade Accredited | ISO 9001:2015 & ISO 14001:2015 Certified",
  placement_info:
    "Department of Human Resource Development (HRD) operates 9 structured verticals including Campus Recruitment Training (CRT), IIIC, and Corporate Relations to provide placement assistance (does not guarantee employment).",
  contact_email: "",
  contact_phone: "",
  website_url: "",
  address: "#14/5, Chikkasandra, Hesaraghatta Main Road, Bengaluru – 560057, Karnataka, India",
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
  is_featured: true,
  status: "published",
  updated_at: VERIFIED_DATE,
  university_details: {
    established_year: "2001",
    founder_management: "Sri Srinivasa Educational & Charitable Trust, Bengaluru",
    campus_area: "Chikkasandra, Hesaraghatta Main Road, North Bengaluru",
    vision_mission:
      "To be a premier institution imparting quality engineering education to address community and industry needs through student-centric learning, teamwork, and industry-institute interaction.",
    milestones: [
      "Verified institutional identity for the requested 'Sathagiri Bangalore' -> Sapthagiri College of Engineering, Bengaluru.",
      "NAAC 'A' Grade accreditation and ISO 9001:2015 & ISO 14001:2015 certification.",
      "VTU-recognized R&D centres across CSE, ECE, EEE, Mechanical, Biotechnology, Physics & Chemistry.",
      "KCET Code: E108 | COMEDK Code: E116.",
    ],
    schools: SAPTHAGIRI_SCHOOLS,
    scholarships: [
      {
        name: "Karnataka State & Central Scholarships",
        waiver: "As per SSP / NSP Government Norms",
        criteria: "Eligible SC/ST/OBC, minority, and merit-cum-means students.",
        retention: "Subject to government portal verification and attendance.",
      },
      {
        name: "Institutional Scholarship & Fee Concessions",
        waiver: "Information currently unavailable. Contact MYRA for guidance.",
        criteria: "Meritorious and deserving candidates as per trust guidelines.",
        retention: "Contact MYRA counselling team for current cycle details.",
      },
    ],
    hostel_fees_detail:
      "On-campus hostel accommodates 270 boys and 150 girls with nutritious dining. Current academic year hostel fee schedule: Information currently unavailable. Contact MYRA for guidance.",
    mess_transport_detail:
      "Hygienic in-house hostel kitchen serving diverse regional tastes; accessible via Bengaluru city transit along Hesaraghatta Main Road.",
    placements: {
      year: "2025–26",
      highest_international: "Information currently unavailable. Contact MYRA for guidance.",
      highest_domestic: "Information currently unavailable. Contact MYRA for guidance.",
      average_package: "Information currently unavailable. Contact MYRA for guidance.",
      recruiters_count: "IT, Product & Core Engineering Recruiters",
      top_recruiters: [
        "IT & Software Services",
        "Core Engineering Firms",
        "Product & Consulting Companies",
      ],
      career_support:
        "Department of HRD provides Campus Recruitment Training (CRT), coding & aptitude prep, hackathons, mock interviews, and corporate connect drives—offering placement assistance without guaranteeing job placement.",
      source_note: "Verified from sapthagiri.edu.in official disclosures.",
    },
    facilities_detail: [
      {
        title: "Library & Information Centre",
        description: "Comprehensive technical library with print volumes, e-journals, and digital study spaces.",
      },
      {
        title: "Departmental & R&D Laboratories",
        description: "Dedicated labs for CSE, ISE, ECE, VLSI, EEE, Mechanical, Civil, and Biotechnology.",
      },
      {
        title: "Boys' & Girls' Hostels",
        description: "Separate hostels accommodating 270 boys and 150 girls with dedicated wardens and mess.",
      },
      {
        title: "HRD Training & Placement Cell",
        description: "9 specialized verticals for coding, soft skills, life skills, and industry-institute innovation.",
      },
      {
        title: "Sports & Cultural Facilities",
        description: "Indoor and outdoor sports near the hostel, Sankalp fest, NSS, and technical clubs.",
      },
    ],
    grievance_antiragging: {
      grm_info: "EduGrievance portal and Anti-Ragging Policy enforced on campus.",
      helpline: "Contact MYRA Educational Services for admission & counselling assistance.",
      email: "MYRA Counselling Desk",
      anti_ragging_chair: "SCE Anti-Ragging Committee",
    },
    research_collaborations:
      "VTU-recognized R&D departments, Industry-Institute Innovation Council (IIIC), and International Conference (ICGCP).",
    faqs: [
      {
        question: "Is 'Sathagiri Bangalore' the same as Sapthagiri College of Engineering?",
        answer:
          "Yes. We verified that 'Sathagiri Bangalore' refers to Sapthagiri College of Engineering (SCE), located at Chikkasandra, Hesaraghatta Main Road, Bengaluru (KCET Code: E108, COMEDK Code: E116).",
      },
      {
        question: "What are the KCET and COMEDK codes for Sapthagiri College of Engineering?",
        answer:
          "The official KCET code is E108 and the COMEDK code is E116.",
      },
      {
        question: "What courses are offered at Sapthagiri College of Engineering?",
        answer:
          "SCE offers 4-year B.E. programmes in CSE, ISE, ECE, EEE, Mechanical, Civil, and Biotechnology, plus 2-year M.Tech programmes in CSE and VLSI Design & Embedded Systems.",
      },
      {
        question: "How can I enquire about admissions and fees?",
        answer:
          "Use the MYRA Student Enquiry Form on this page. Our counsellors will provide verified KCET, COMEDK, and Management Quota fee details and admission guidance.",
      },
    ],
    services_matrix: [],
  },
};
