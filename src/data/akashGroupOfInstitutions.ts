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
const SOURCE_URL = "https://www.akashinstitutions.com/";

export const AKASH_SCHOOLS: AcademicSchoolRecord[] = [
  {
    id: "sch-10-med",
    college_id: "col-10",
    name: "Akash Institute of Medical Sciences & Research Centre",
    short_name: "Medicine & Allied Health",
    overview:
      "Offers NMC-approved MBBS and MD/MS programmes alongside RGUHS-affiliated Allied Health Sciences, Physiotherapy (BPT/MPT), and Nursing programmes supported by an attached teaching hospital and simulation centre.",
    departments: [
      "Medicine (MBBS / MD / MS)",
      "Nursing (B.Sc. Nursing / GNM)",
      "Physiotherapy (BPT / MPT)",
      "Allied Health Sciences (B.Sc. MIT, MLT, OTT, Cardiac Care, Optometry)",
      "Paramedical Diplomas",
    ],
    leadership: "Dean & Medical Superintendent",
    facilities: [
      "Akash Centre for Advanced Simulation",
      "Attached Teaching Hospital & Clinical Wards",
      "Anatomy, Pathology & Diagnostic Labs",
    ],
    laboratories: [
      "High-Fidelity Clinical Simulation Lab",
      "Medical Imaging & Radiology Lab",
      "Physiotherapy & Rehabilitation Clinic",
    ],
    research_activities:
      "Clinical research trials, medical conferences, and hands-on hospital rotations.",
    career_scope:
      "Medical Doctor, Specialist Surgeon/Physician, Registered Nurse, Physiotherapist, Clinical Technologist.",
    source_url: SOURCE_URL,
  },
  {
    id: "sch-10-eng",
    college_id: "col-10",
    name: "Akash Institute of Engineering & Technology",
    short_name: "Engineering & Tech",
    overview:
      "AICTE-approved and VTU-affiliated engineering institute offering B.E./B.Tech programmes in Computer Science, AI & Data Science, Information Science, Electronics & Communication, and Mechanical Engineering.",
    departments: [
      "Computer Science & Engineering",
      "Artificial Intelligence & Data Science",
      "Information Science & Engineering",
      "Electronics & Communication Engineering",
      "Mechanical & Civil Engineering",
    ],
    leadership: "Principal, Engineering & Technology",
    facilities: [
      "Modern Computing & AI Labs",
      "Electronics & Embedded Workshops",
      "Digital Engineering Library",
    ],
    laboratories: [
      "AI, Data Science & Coding Lab",
      "ECE & VLSI Design Lab",
      "Mechanical & CAD Workshop",
    ],
    research_activities:
      "Technical hackathons, industry projects, and skill-certification bootcamps.",
    career_scope:
      "Software Engineer, AI/Data Scientist, Systems Analyst, Electronics & Core Engineer.",
    source_url: SOURCE_URL,
  },
  {
    id: "sch-10-mgmt",
    college_id: "col-10",
    name: "Akash Institute of Management & Science",
    short_name: "Management, BCA & Commerce",
    overview:
      "Offers undergraduate and postgraduate programmes in Management, Computer Applications, Commerce, Pharmacy, and Life Sciences with industry-integrated tracks.",
    departments: [
      "Management Studies (BBA / MBA)",
      "Computer Applications (BCA / MCA)",
      "Commerce (B.Com)",
      "Pharmacy & Life Sciences",
    ],
    leadership: "Director, Management & Science",
    facilities: [
      "Smart Classrooms & Seminar Halls",
      "Computer Applications & Analytics Lab",
      "Placement Readiness & Soft-Skills Centre",
    ],
    laboratories: ["BCA/MCA Computing Lab", "Life Sciences & Pharmacy Labs"],
    research_activities:
      "Industry internships, corporate readiness workshops, and domain certifications.",
    career_scope:
      "Business Analyst, Aviation/Logistics Manager, Software Developer, Financial Executive.",
    source_url: SOURCE_URL,
  },
];

interface AkashCourseInput {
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

const AKASH_COURSE_INPUTS: AkashCourseInput[] = [
  {
    id: "crs-10-be-cse",
    schoolId: "sch-10-eng",
    schoolName: "Akash Institute of Engineering & Technology",
    title: "B.E. / B.Tech Computer Science & Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Core CSE, AI & Data Science, Cloud & Software Systems",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 / 2nd PUC with Physics, Mathematics and Chemistry/CS/Electronics (min. 45% aggregate; 40% for reserved categories).",
    entranceExam: "KCET / COMEDK UGET / Management Quota",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Software Developer, Data Engineer, AI Specialist, Full Stack Engineer.",
  },
  {
    id: "crs-10-be-aids",
    schoolId: "sch-10-eng",
    schoolName: "Akash Institute of Engineering & Technology",
    title: "B.E. / B.Tech Artificial Intelligence & Data Science",
    degreeLevel: "Undergraduate",
    specialization: "Machine Learning, Deep Learning & Big Data Analytics",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 / 2nd PUC with Physics and Mathematics.",
    entranceExam: "KCET / COMEDK UGET / Management Quota",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "AI Engineer, Machine Learning Developer, Data Scientist.",
  },
  {
    id: "crs-10-be-ece",
    schoolId: "sch-10-eng",
    schoolName: "Akash Institute of Engineering & Technology",
    title: "B.E. / B.Tech Electronics & Communication Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Embedded Systems, VLSI & IoT Communications",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 / 2nd PUC with Physics and Mathematics.",
    entranceExam: "KCET / COMEDK UGET / Management Quota",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Embedded Engineer, Hardware Engineer, Telecom Specialist.",
  },
  {
    id: "crs-10-bca",
    schoolId: "sch-10-mgmt",
    schoolName: "Akash Institute of Management & Science",
    title: "BCA (Bachelor of Computer Applications)",
    degreeLevel: "Undergraduate",
    specialization: "Computer Applications, Data Science & Cloud Tracks",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 / 2nd PUC pass in any stream from a recognized board.",
    entranceExam: "Merit / Akash Entrance Test (AET) for scholarships",
    tuitionFee: "₹60,000 – ₹1,50,000+ per year (varies by specialization track; confirm via MYRA)",
    feePeriod: "Per Year",
    careers: "Software Developer, Web & App Developer, IT Support Analyst.",
  },
  {
    id: "crs-10-bba",
    schoolId: "sch-10-mgmt",
    schoolName: "Akash Institute of Management & Science",
    title: "BBA (Bachelor of Business Administration)",
    degreeLevel: "Undergraduate",
    specialization: "General Management, Aviation, Logistics & Supply Chain",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 / 2nd PUC pass from a recognized board.",
    entranceExam: "Merit / Akash Entrance Test (AET)",
    tuitionFee: "₹60,000 – ₹1,50,000+ per year (varies by specialization track; confirm via MYRA)",
    feePeriod: "Per Year",
    careers: "Operations Executive, Aviation & Logistics Coordinator, Marketing Analyst.",
  },
  {
    id: "crs-10-bcom",
    schoolId: "sch-10-mgmt",
    schoolName: "Akash Institute of Management & Science",
    title: "B.Com (Bachelor of Commerce)",
    degreeLevel: "Undergraduate",
    specialization: "Accounting, Finance & Corporate Taxation",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 / 2nd PUC pass from a recognized board.",
    entranceExam: "Merit-based admission",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Financial Analyst, Tax Associate, Corporate Accountant.",
  },
  {
    id: "crs-10-mbbs",
    schoolId: "sch-10-med",
    schoolName: "Akash Institute of Medical Sciences & Research Centre",
    title: "MBBS (Bachelor of Medicine & Bachelor of Surgery)",
    degreeLevel: "Undergraduate",
    specialization: "Clinical Medicine & Surgery (NMC Approved)",
    duration: "4.5 Years + 1 Year Compulsory Rotating Internship",
    eligibility: "10+2 with Physics, Chemistry, Biology/Biotechnology and English (min. 50% PCB for General).",
    entranceExam: "NEET-UG (KEA Counselling)",
    tuitionFee: "As per Karnataka Govt / KEA Medical Counselling norms. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Medical Officer, Resident Doctor, Clinical Specialist (post MD/MS).",
  },
  {
    id: "crs-10-bsc-nursing",
    schoolId: "sch-10-med",
    schoolName: "Akash Institute of Medical Sciences & Research Centre",
    title: "B.Sc. Nursing",
    degreeLevel: "Undergraduate",
    specialization: "Clinical Nursing, Critical Care & Community Health (INC/KNC)",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Chemistry, Biology and English (min. 45% aggregate).",
    entranceExam: "KCET / KEA Nursing Counselling",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Registered Nurse, ICU Specialist Nurse, Nursing Educator.",
  },
  {
    id: "crs-10-bpt",
    schoolId: "sch-10-med",
    schoolName: "Akash Institute of Medical Sciences & Research Centre",
    title: "Bachelor of Physiotherapy (BPT)",
    degreeLevel: "Undergraduate",
    specialization: "Orthopaedic, Neurological & Cardiopulmonary Rehab",
    duration: "4.5 Years (including 6-month internship)",
    eligibility: "10+2 with Physics, Chemistry and Biology.",
    entranceExam: "Merit / RGUHS Norms",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Physiotherapist, Sports Rehab Therapist, Hospital Rehab Specialist.",
  },
  {
    id: "crs-10-allied",
    schoolId: "sch-10-med",
    schoolName: "Akash Institute of Medical Sciences & Research Centre",
    title: "B.Sc. Allied Health Sciences (MLT / MIT / OTT / Cardiac Care / Optometry)",
    degreeLevel: "Undergraduate",
    specialization: "Medical Lab Tech, Imaging, Anaesthesia & OTT, Cardiac Care, Optometry",
    duration: "3–4 Years (including clinical training)",
    eligibility: "10+2 with Physics, Chemistry and Biology.",
    entranceExam: "Merit / RGUHS Norms",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Diagnostic Technologist, OT Technologist, Cardiac Care Specialist.",
  },
  {
    id: "crs-10-mba",
    schoolId: "sch-10-mgmt",
    schoolName: "Akash Institute of Management & Science",
    title: "MBA (Master of Business Administration)",
    degreeLevel: "Postgraduate",
    specialization: "Finance, Marketing, HR, Logistics & Healthcare Management",
    duration: "2 Years (4 Semesters)",
    eligibility: "Recognized Bachelor's degree with minimum 50% aggregate (45% for reserved categories).",
    entranceExam: "PGCET / KMAT / CAT / MAT",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Business Manager, Operations Lead, Financial & HR Specialist.",
  },
  {
    id: "crs-10-mca",
    schoolId: "sch-10-mgmt",
    schoolName: "Akash Institute of Management & Science",
    title: "MCA (Master of Computer Applications)",
    degreeLevel: "Postgraduate",
    specialization: "Software Architecture, Cloud & Enterprise Computing",
    duration: "2 Years (4 Semesters)",
    eligibility: "BCA / B.Sc. (CS/IT) or Bachelor's degree with Mathematics at 10+2 or degree level.",
    entranceExam: "PGCET / KMAT",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Senior Software Engineer, Cloud Architect, Systems Analyst.",
  },
  {
    id: "crs-10-mpt",
    schoolId: "sch-10-med",
    schoolName: "Akash Institute of Medical Sciences & Research Centre",
    title: "Master of Physiotherapy (MPT)",
    degreeLevel: "Postgraduate",
    specialization: "Musculoskeletal, Neuro & Sports Physiotherapy",
    duration: "2 Years",
    eligibility: "BPT degree from a recognized university with completed internship.",
    entranceExam: "Merit / RGUHS Norms",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Senior Physiotherapist, Clinical Researcher, Academic Lecturer.",
  },
  {
    id: "crs-10-diploma-paramed",
    schoolId: "sch-10-med",
    schoolName: "Akash Institute of Medical Sciences & Research Centre",
    title: "Diploma in Paramedical Sciences (MLT / DOT & AT / Dialysis / Ophthalmic)",
    degreeLevel: "Diploma",
    specialization: "Medical Records, Health Inspector, Dialysis, OT & Anaesthesia Tech",
    duration: "2–3 Years",
    eligibility: "10th / 10+2 pass as per Karnataka Paramedical Board norms.",
    entranceExam: "Merit-based admission",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Paramedical Technician, Dialysis Technologist, OT Assistant.",
  },
];

export const AKASH_COURSES: CourseRecord[] = AKASH_COURSE_INPUTS.map((c) => ({
  id: c.id,
  college_id: "col-10",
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

export const AKASH_COURSE_FEES: CourseFeeRecord[] = AKASH_COURSE_INPUTS.map((c) => ({
  id: `fee-${c.id}`,
  course_id: c.id,
  tuition_fee: c.tuitionFee,
  fee_period: c.feePeriod,
  additional_fees_note:
    "University registration/eligibility, clinical/lab, and uniform fees may apply separately during first-year admission.",
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const AKASH_ADMISSION_RECORD: AdmissionRecord = {
  id: "adm-10",
  college_id: "col-10",
  admission_process:
    "Admissions at Akash Group of Institutions follow statutory entrance norms (NEET-UG for MBBS, KCET/COMEDK for Engineering & Nursing, PGCET/KMAT for PG) as well as merit/management quota pathways. MYRA Educational Services handles student counselling, eligibility checks, AET scholarship guidance, and complete admission assistance.",
  important_dates:
    "2026–27 admissions open. Contact MYRA for Karnataka state counselling and institutional admission schedules.",
  required_documents:
    "10th & 12th / 2nd PUC Marks Cards; Entrance Exam Rank Card (NEET / KCET / COMEDK / PGCET / KMAT where applicable); Transfer & Migration Certificate; Study/Character Certificate; Government Photo ID & Passport Photographs.",
  application_info:
    "Apply exclusively through MYRA Educational Services for verified quota guidance, AET scholarship assessment, and complete documentation support.",
  announcement_title: "2026–27 Admissions Open via MYRA Counselling",
  announcement_body:
    "Admissions open across Medicine, Engineering, Management, Nursing, Physiotherapy, and Allied Health Sciences at Akash Group of Institutions, Devanahalli, Bengaluru.",
  announcement_expires_at: null,
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_updated_date: VERIFIED_DATE,
};

export const AKASH_FACILITIES_RECORD: FacilityRecord = {
  id: "fac-10",
  college_id: "col-10",
  campus_infrastructure:
    "50-acre main campus in Devanahalli near Kempegowda International Airport plus a 4-acre city campus, featuring attached teaching hospital, sports grounds, cultural fests, and student clubs.",
  hostel_availability:
    "Separate secure hostels for boys and girls with multi-sharing rooms, hygienic multi-cuisine veg and non-veg mess, Wi-Fi, and 24/7 security (estimated ~₹90,000–₹1,00,000+/year inclusive of mess; confirm exact fee via MYRA).",
  transport_availability:
    "Dedicated college bus network connecting Devanahalli campus with key areas across Bengaluru.",
  library_labs:
    "Central digital and print library; Akash Centre for Advanced Simulation with high-fidelity mannequins, attached teaching hospital, AI/CSE computing labs, and paramedical diagnostic labs.",
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
};

export const AKASH_GALLERY_ITEMS: CollegeGalleryItem[] = [
  {
    id: "gal-10-1",
    college_id: "col-10",
    image_url: "/images/akash/campus-hero.png",
    caption: "Akash Group of Institutions 50-Acre Main Campus, Devanahalli, Bengaluru",
    category: "Main Campus",
    source_url: SOURCE_URL,
    source_label: "Akash Group of Institutions Official",
    sort_order: 1,
  },
  {
    id: "gal-10-2",
    college_id: "col-10",
    image_url: "/images/akash/campus-block.png",
    caption: "Academic Blocks & Smart Learning Infrastructure",
    category: "Academic Blocks",
    source_url: SOURCE_URL,
    source_label: "Akash Group of Institutions Official",
    sort_order: 2,
  },
  {
    id: "gal-10-3",
    college_id: "col-10",
    image_url: "/images/akash/campus-lab.png",
    caption: "Advanced Simulation Centre & Departmental Laboratories",
    category: "Laboratories",
    source_url: SOURCE_URL,
    source_label: "Akash Group of Institutions Official",
    sort_order: 3,
  },
  {
    id: "gal-10-4",
    college_id: "col-10",
    image_url: "/images/akash/campus-library.png",
    caption: "Central Digital Library & Reading Halls",
    category: "Library",
    source_url: SOURCE_URL,
    source_label: "Akash Group of Institutions Official",
    sort_order: 4,
  },
  {
    id: "gal-10-5",
    college_id: "col-10",
    image_url: "/images/akash/campus-hostel.png",
    caption: "Student Residential Hostels & Dining Facilities",
    category: "Hostel",
    source_url: SOURCE_URL,
    source_label: "Akash Group of Institutions Official",
    sort_order: 5,
  },
  {
    id: "gal-10-6",
    college_id: "col-10",
    image_url: "/images/akash/campus-sports.png",
    caption: "Sports Grounds & Campus Recreation",
    category: "Sports",
    source_url: SOURCE_URL,
    source_label: "Akash Group of Institutions Official",
    sort_order: 6,
  },
];

export const AKASH_VIDEO_ITEMS: CollegeVideoItem[] = [];

export const AKASH_COLLEGE_RECORD: CollegeRecord = {
  id: "col-10",
  slug: "akash-group-of-institutions",
  name: "Akash Group of Institutions",
  location: "Devanahalli, Bengaluru, Karnataka, India",
  institution_type: "Multidisciplinary Group of Institutions (Est. 2010)",
  logo_url: "/images/akash/logo.svg",
  campus_image_url: "/images/akash/campus-hero.png",
  short_description:
    "Established in 2010 near Kempegowda International Airport in Devanahalli, Bengaluru, spanning a 50-acre main campus and 4-acre city campus across Medicine, Engineering, Management, Nursing, Physiotherapy, and Allied Health.",
  about_text:
    "Akash Group of Institutions (AGI), established in 2010 in Devanahalli, Bengaluru, is a multidisciplinary educational ecosystem spanning a 50-acre main campus and a 4-acre city campus near Kempegowda International Airport. Its constituent colleges are affiliated with Visvesvaraya Technological University (VTU), Rajiv Gandhi University of Health Sciences (RGUHS), and Bangalore University, with statutory approvals from NMC, AICTE, INC, KNC, and PCI.",
  affiliation_accreditation:
    "Affiliated to VTU, RGUHS & Bangalore University | Approved by NMC, AICTE, INC, KNC & PCI | Recognised by Govt. of Karnataka",
  placement_info:
    "Dedicated Training & Placement Cell offering 100% placement assistance, soft-skills training, mock interviews, and industry-integrated skill partnerships (distinct from guaranteed placement).",
  contact_email: "",
  contact_phone: "",
  website_url: "",
  address: "Prasannahalli Road, Devanahalli, Near Kempegowda International Airport, Bengaluru – 562110, Karnataka, India",
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
  is_featured: true,
  status: "published",
  updated_at: VERIFIED_DATE,
  university_details: {
    established_year: "2010",
    founder_management: "Akash Educational & Development Trust, Bengaluru",
    campus_area: "50-Acre Main Campus (Devanahalli) + 4-Acre City Campus",
    vision_mission:
      "To deliver ethical, hands-on, and globally relevant education across healthcare, engineering, and management so every student becomes a capable and compassionate leader.",
    milestones: [
      "Established in 2010 in Devanahalli, North Bengaluru near Kempegowda International Airport.",
      "50-acre green main campus with attached teaching hospital and Advanced Simulation Centre.",
      "Multi-university affiliations: VTU (Engineering), RGUHS (Medical/Health), Bangalore University (Management).",
      "Industry training collaborations including TCS iON integrated components, ILET Solutions, and Magic Bus Foundation.",
    ],
    schools: AKASH_SCHOOLS,
    scholarships: [
      {
        name: "Akash Entrance Test (AET) Merit Scholarship",
        waiver: "Institutional Tuition Concession (varies by AET score)",
        criteria: "Meritorious performance in the Akash Entrance Test (AET) and qualifying exams.",
        retention: "Subject to annual academic and attendance standards.",
      },
      {
        name: "Award of Excellence & Co-Curricular Honours",
        waiver: "Institutional Merit & Sports/Cultural Recognition",
        criteria: "Department toppers and state/national level sports or cultural achievers.",
        retention: "Evaluated annually by the institutional scholarship committee.",
      },
      {
        name: "State & National Scholarships",
        waiver: "As per Karnataka / Central Govt. SSP/NSP norms",
        criteria: "Eligible SC/ST/OBC and minority students applying through official portals.",
        retention: "Subject to government verification.",
      },
    ],
    hostel_fees_detail:
      "Separate boys' and girls' hostels on campus; estimated ~₹90,000–₹1,00,000+/year inclusive of mess (plus refundable caution deposit). Contact MYRA for exact room-wise fee schedule.",
    mess_transport_detail:
      "Hygienic multi-cuisine vegetarian and non-vegetarian dining; college buses connecting Devanahalli campus with major Bengaluru localities.",
    placements: {
      year: "2025–26",
      highest_international: "Information currently unavailable. Contact MYRA for guidance.",
      highest_domestic: "Information currently unavailable. Contact MYRA for guidance.",
      average_package: "Information currently unavailable. Contact MYRA for guidance.",
      recruiters_count: "Corporate, IT, Hospital & Aviation Recruiters",
      top_recruiters: [
        "IT & Software Services",
        "Multi-Specialty Hospitals",
        "Logistics & Aviation Firms",
        "TCS iON Training Partner",
      ],
      career_support:
        "The Training & Placement Cell provides 100% placement assistance through aptitude grooming, clinical internships, mock interviews, and industry connect drives—not a job guarantee.",
      source_note: "Verified from akashinstitutions.com official disclosures.",
    },
    facilities_detail: [
      {
        title: "Akash Centre for Advanced Simulation",
        description: "High-fidelity clinical mannequins and simulators for CPR, airway management, and emergency medical training.",
      },
      {
        title: "50-Acre Main Campus & 4-Acre City Campus",
        description: "Pollution-free green campus near Kempegowda International Airport with modern academic blocks.",
      },
      {
        title: "Central Digital Library",
        description: "Extensive print and e-journal collections across medical, engineering, and management streams.",
      },
      {
        title: "Hostels & Multi-Cuisine Dining",
        description: "Separate secure boys' and girls' hostels with veg and non-veg dining halls.",
      },
      {
        title: "Sports & Recreation",
        description: "Outdoor sports fields, indoor games, and student wellness infrastructure.",
      },
      {
        title: "Bengaluru Bus Connectivity",
        description: "Fleet of college buses linking North Bengaluru and city hubs to Devanahalli.",
      },
    ],
    grievance_antiragging: {
      grm_info: "Institutional Anti-Ragging & Student Support Cell.",
      helpline: "Contact MYRA Educational Services for admission & counselling assistance.",
      email: "MYRA Counselling Desk",
      anti_ragging_chair: "AGI Anti-Ragging Committee",
    },
    research_collaborations:
      "Clinical simulation research, TCS iON integrated skill tracks, ILET Solutions, and Magic Bus Foundation.",
    faqs: [
      {
        question: "Where is Akash Group of Institutions located?",
        answer:
          "Akash Group of Institutions is located at Prasannahalli Road, Devanahalli, near Kempegowda International Airport, Bengaluru – 562110, Karnataka.",
      },
      {
        question: "Which universities and councils approve Akash Group of Institutions?",
        answer:
          "Depending on the programme, constituent colleges are affiliated with VTU, RGUHS, or Bangalore University, and approved by NMC, AICTE, INC, KNC, and PCI.",
      },
      {
        question: "Does Akash Group of Institutions offer scholarships?",
        answer:
          "Yes, students can apply for institutional merit scholarships through the Akash Entrance Test (AET), departmental excellence awards, and state/national scholarships.",
      },
      {
        question: "How do I apply for admission through MYRA?",
        answer:
          "Fill out the MYRA Student Enquiry Form on this page. Our counsellors will guide you on course eligibility, quota options, fee structure, and admission steps.",
      },
    ],
    services_matrix: [],
  },
};
