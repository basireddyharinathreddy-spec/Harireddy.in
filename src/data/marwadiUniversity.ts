import type {
  AdmissionRecord,
  CollegeGalleryItem,
  CollegeRecord,
  CollegeVideoItem,
  CourseFeeRecord,
  CourseRecord,
  FacilityRecord,
} from "@/types/platform";

const VERIFIED_DATE = "2026-12-22";
const OFFICIAL_SOURCE = "https://www.marwadiuniversity.ac.in/";

export const MARWADI_COLLEGE_RECORD: CollegeRecord = {
  id: "col-08",
  slug: "marwadi-university",
  name: "Marwadi University",
  location: "Gauridad, Rajkot, Gujarat, India",
  institution_type: "State Private University (NAAC A+ Accredited)",
  logo_url: "/images/colleges/marwadi-university/logo.png",
  campus_image_url: "/images/colleges/marwadi-university/marwadi-campus-infrastructure.jpg",
  short_description:
    "NAAC A+ accredited State Private University in Rajkot, Gujarat, conferred 'Centre of Excellence' status by the Government of Gujarat, offering Engineering, Pharmacy, Management, Law, Physiotherapy, Nursing, Computer Applications, Science, Diploma & PhD programmes.",
  about_text:
    "Marwadi University (MU), established on May 9, 2016 under the Gujarat Private Universities Act No. 9 of 2016, evolved from the Marwadi Education Foundation's institutions in Rajkot (founded 2008–2009). Located on Rajkot–Morbi Road, Gauridad, Rajkot, Gujarat, the university holds prestigious NAAC A+ Accreditation, UGC recognition under Section 2(f), and 'Centre of Excellence' status from the Government of Gujarat. With a sprawling Wi-Fi-enabled green campus, PARAM SHAVAK supercomputing facility, RFID-enabled library, 4,500+ capacity hostels, and 500+ annual recruiters, Marwadi University delivers multidisciplinary, research-driven, and industry-aligned higher education.",
  affiliation_accreditation:
    "NAAC A+ Accredited | Centre of Excellence (Govt. of Gujarat) | UGC Section 2(f) | AICTE, PCI, BCI, NBA & UGC-DEB Approved",
  placement_info:
    "Highest Package: ₹34.5 LPA | Average Package: ₹5.0–5.7 LPA | 500+ Recruiters & 3,000+ Internships Annually (2024–2025)",
  contact_email: "admissions@myraeducation.in",
  contact_phone: "+91 81489 19790",
  website_url: OFFICIAL_SOURCE,
  address: "Rajkot–Morbi Road, Gauridad, Rajkot, Gujarat – 360003, India",
  source_url: OFFICIAL_SOURCE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
  is_featured: true,
  status: "published",
  updated_at: VERIFIED_DATE,
  university_details: {
    established_year: "2016 (Origins in 2008–2009)",
    founder_management: "Marwadi Education Foundation, Rajkot",
    campus_area: "Sprawling Green Wi-Fi Campus, Gauridad, Rajkot",
    vision_mission:
      "Vision: To foster an environment of academic excellence, research, and innovation that empowers students with global competence, ethical values, and entrepreneurial spirit. Mission: To provide accessible, multidisciplinary, and industry-integrated higher education backed by modern infrastructure, supercomputing research facilities, and holistic student development.",
    milestones: [
      "2008–2009: Marwadi Education Foundation established higher-education institutions in Rajkot.",
      "May 9, 2016: Officially established as Marwadi University under Gujarat Private Universities Act No. 9 of 2016.",
      "Awarded prestigious NAAC A+ Accreditation for quality teaching, governance, and research.",
      "Conferred 'Centre of Excellence' status by the Government of Gujarat.",
      "Equipped with PARAM SHAVAK Supercomputer (GUJCOST) for AI, ML, and scientific research.",
    ],
    schools: [
      {
        id: "mu-school-eng",
        college_id: "col-08",
        name: "Faculty of Engineering & Technology",
        short_name: "Engineering & Tech",
        overview:
          "Offers AICTE/NBA-aligned B.Tech, M.Tech, and Polytechnic Diploma programmes with supercomputing and industry-integrated labs.",
        departments: [
          "Computer Engineering & CSE (AI & ML, Data Science, Cyber Security)",
          "Information & Communication Technology (ICT) & IT",
          "Electronics & Communication, Electrical, Mechanical, Civil & Chemical Engineering",
        ],
        leadership: "Dean, Faculty of Engineering & Technology",
        facilities: ["PARAM SHAVAK Supercomputer", "Smart Classrooms", "Central Workshop"],
        laboratories: ["AI & Data Science Lab", "Robotics & Automation Lab", "Cyber Security Lab"],
        research_activities: "Funded R&D projects, patent filings, and GUJCOST supercomputing research.",
        career_scope: "Software Engineering, AI/ML, Core Engineering, R&D, and Global Tech Roles.",
        source_url: OFFICIAL_SOURCE,
      },
      {
        id: "mu-school-mgmt",
        college_id: "col-08",
        name: "Faculty of Management Studies",
        short_name: "Management",
        overview:
          "Delivers BBA, BBA (Hons.), and MBA programmes focused on Business Analytics, International Business, Finance, Marketing, and HR.",
        departments: ["BBA & BBA (Hons.)", "MBA"],
        leadership: "Dean, Faculty of Management Studies",
        facilities: ["Business Analytics Lab", "Seminar Halls", "Case Study Rooms"],
        laboratories: ["Bloomberg / Financial Analytics Lab"],
        research_activities: "Industry consultancy, management case research, and entrepreneurship cell.",
        career_scope: "Management Consulting, Analytics, Banking & Finance, Marketing & Entrepreneurship.",
        source_url: OFFICIAL_SOURCE,
      },
      {
        id: "mu-school-pharm",
        college_id: "col-08",
        name: "Faculty of Pharmacy",
        short_name: "Pharmacy",
        overview: "PCI-approved B.Pharm and M.Pharm programmes with clinical and formulation research.",
        departments: ["B.Pharm", "M.Pharm (Pharmaceutics, Pharmacology, Quality Assurance)"],
        leadership: "Dean, Faculty of Pharmacy",
        facilities: ["Medicinal Garden", "Central Instrumentation Facility"],
        laboratories: ["Pharmaceutics Lab", "Pharmacology Lab", "Pharmaceutical Chemistry Lab"],
        research_activities: "Drug formulation, clinical research, and regulatory affairs.",
        career_scope: "Pharmaceutical R&D, Quality Control, Clinical Research, Hospital Pharmacy.",
        source_url: OFFICIAL_SOURCE,
      },
      {
        id: "mu-school-law",
        college_id: "col-08",
        name: "Faculty of Law",
        short_name: "Law",
        overview: "BCI-approved integrated B.A. LL.B. (Hons.), B.Com. LL.B. (Hons.), and LL.M. programmes.",
        departments: ["Integrated LL.B. (Hons.)", "LL.M."],
        leadership: "Dean, Faculty of Law",
        facilities: ["Moot Court Hall", "Legal Aid Clinic", "Law Library"],
        laboratories: ["Moot Court & Trial Advocacy"],
        research_activities: "Constitutional, corporate, and IPR legal research.",
        career_scope: "Advocacy, Corporate Legal Counsel, Judicial Services, Policy Analysis.",
        source_url: OFFICIAL_SOURCE,
      },
      {
        id: "mu-school-health",
        college_id: "col-08",
        name: "Faculties of Physiotherapy, Nursing & Science",
        short_name: "Health & Sciences",
        overview:
          "Comprehensive clinical and scientific programmes including BPT, MPT, B.Sc. Nursing, B.Sc., and M.Sc.",
        departments: ["Physiotherapy (BPT/MPT)", "Nursing (B.Sc. Nursing)", "Science (B.Sc./M.Sc.)"],
        leadership: "Deans of Physiotherapy, Nursing & Science",
        facilities: ["Clinical Rehabilitation Centre", "Nursing Simulation Labs", "Bioscience Labs"],
        laboratories: ["Electrotherapy & Exercise Therapy Lab", "Microbiology & Biotech Labs"],
        research_activities: "Clinical rehabilitation studies, public health, and applied sciences.",
        career_scope: "Clinical Physiotherapy, Hospital Nursing, Biotech & Scientific Research.",
        source_url: OFFICIAL_SOURCE,
      },
    ],
    hostel_fees_detail:
      "On-campus modern boys and girls hostels (4,500+ capacity) with AC and non-AC rooms (2, 3, 4, 6, and 8-bed options), hygienic mess, gym, and 24/7 security. Contact MYRA Educational Services for the latest fee details.",
    mess_transport_detail:
      "Hygienic & nutritious mess facilities on campus; large fleet of buses and cars connecting Rajkot, Morbi, Gondal, Jasdan, and surrounding regions.",
    placements: {
      year: "2024–2025",
      highest_international: "₹34.5 LPA (Overall Highest)",
      highest_domestic: "₹34.5 LPA",
      average_package: "₹5.0 LPA – ₹5.7 LPA (Median: ₹5.0 LPA)",
      recruiters_count: "500+ Companies Annually",
      top_recruiters: [
        "TCS",
        "Reliance Industries",
        "Capgemini",
        "Infosys",
        "Tech Mahindra",
        "HDFC Bank",
        "Zydus",
      ],
      career_support:
        "Dedicated Career Development Centre facilitating 3,000+ internships annually, pre-placement training, aptitude & coding bootcamps, and 1,000+ students placed at ₹5 LPA+.",
      source_note: "Verified from Marwadi University official placement disclosures & NIRF data (2024–2025).",
    },
    facilities_detail: [
      {
        title: "PARAM SHAVAK Supercomputer & Research Labs",
        description:
          "High-performance computing facility awarded by GUJCOST (Govt. of Gujarat) for AI, ML, Data Science, and scientific simulations.",
      },
      {
        title: "RFID-Enabled Central Library",
        description:
          "Extensive physical volumes, digital repositories, AR/VR-enabled interactive books, collaborative study rooms, and SAMVAD.",
      },
      {
        title: "Auditorium & Open-Air Amphitheatre",
        description:
          "Two-layered air-conditioned theatre-style auditorium (800–1,000+ seats) and 1,000+ capacity open-air amphitheatre.",
      },
      {
        title: "Sports Complex, Lake & Gymnasium",
        description:
          "Multi-acre sports complex (cricket, football, athletics), indoor/outdoor gyms, and central lake with jogging track.",
      },
      {
        title: "Hostels, Medical & 24/7 Security",
        description:
          "4,500+ hostel capacity, 1,700+ CCTV cameras, medical room with 24/7 ambulance, and on-campus banking/ATM.",
      },
    ],
    grievance_antiragging: {
      grm_info: "Marwadi University maintains a strict zero-tolerance anti-ragging and student grievance redressal cell.",
      helpline: "+91 81489 19790 (MYRA Guidance)",
      email: "admissions@myraeducation.in",
      anti_ragging_chair: "University Anti-Ragging Committee, Gauridad, Rajkot",
    },
    research_collaborations:
      "Active Research & Development Cell offering Ph.D. programmes, GUJCOST-supported PARAM SHAVAK supercomputing, and global university exchange partnerships.",
    faqs: [
      {
        question: "Is Marwadi University NAAC accredited?",
        answer:
          "Yes, Marwadi University holds NAAC A+ Accreditation and has been conferred 'Centre of Excellence' status by the Government of Gujarat.",
      },
      {
        question: "Where is Marwadi University located?",
        answer:
          "The campus is located on Rajkot–Morbi Road, Gauridad, Rajkot, Gujarat – 360003, India.",
      },
      {
        question: "How can I apply to Marwadi University?",
        answer:
          "Submit an enquiry through MYRA Educational Services on this page. Our advisors provide free eligibility checks, ACPC/entrance counselling, and complete admission assistance.",
      },
    ],
    services_matrix: [
      {
        category: "Eligibility & Course Selection",
        university_provides: "Official programme curricula & ACPC/UGC norms",
        myra_assists: "1-on-1 profile evaluation & specialisation matching",
        requires_confirmation: "Final mark sheets & entrance scores",
      },
      {
        category: "Admissions & Counselling",
        university_provides: "Seat allotment & official enrollment",
        myra_assists: "End-to-end application, document & counselling guidance",
        requires_confirmation: "Original document verification at campus",
      },
    ],
  },
};

const rawCourses: Array<{
  id: string;
  school_name: string;
  title: string;
  degree_level: string;
  specialization: string;
  duration: string;
  eligibility: string;
  entrance_exam: string;
  career_opportunities: string;
}> = [
  {
    id: "mu-btech",
    school_name: "Engineering & Technology",
    title: "B.Tech (Bachelor of Technology)",
    degree_level: "UG",
    specialization:
      "Computer Engineering, CSE, CSE (AI & ML), CSE (Data Science), Cyber Security, ICT, IT, ECE, Chemical, Civil, Electrical, Mechanical (Robotics & Automation)",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 (Science) with Physics, Mathematics & Chemistry/CS/IT/Biology as per ACPC/AICTE norms.",
    entrance_exam: "GUJCET / JEE Main / University Merit",
    career_opportunities: "Software Engineer, AI/ML Engineer, Data Scientist, Cyber Security Analyst, Core Engineer.",
  },
  {
    id: "mu-mtech",
    school_name: "Engineering & Technology",
    title: "M.Tech (Master of Technology)",
    degree_level: "PG",
    specialization: "Computer Engineering, Mechanical, Civil / Structural, Electrical Engineering",
    duration: "2 Years (4 Semesters)",
    eligibility: "B.E. / B.Tech in relevant discipline with minimum qualifying marks.",
    entrance_exam: "GATE / PGCET / University Merit",
    career_opportunities: "Senior Design Engineer, R&D Lead, Technical Architect, Academician.",
  },
  {
    id: "mu-diploma",
    school_name: "Diploma Programmes",
    title: "Diploma in Engineering (Polytechnic)",
    degree_level: "Diploma",
    specialization: "Computer, IT, Mechanical, Civil, Electrical, Automobile / Chemical Engineering",
    duration: "3 Years (6 Semesters)",
    eligibility: "Passed 10th (SSC) examination from a recognized board.",
    entrance_exam: "ACPDC Merit / Direct Admission",
    career_opportunities: "Junior Engineer, Technical Supervisor, Lateral Entry into B.Tech.",
  },
  {
    id: "mu-bpharm",
    school_name: "Pharmacy",
    title: "B.Pharm (Bachelor of Pharmacy)",
    degree_level: "UG",
    specialization: "Pharmaceutical Sciences",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics/Biology (PCM/PCB) meeting PCI norms.",
    entrance_exam: "GUJCET / NEET / ACPC Merit",
    career_opportunities: "Pharmacist, Quality Control Analyst, Clinical Research Associate.",
  },
  {
    id: "mu-mpharm",
    school_name: "Pharmacy",
    title: "M.Pharm (Master of Pharmacy)",
    degree_level: "PG",
    specialization: "Pharmaceutics, Pharmacology, Pharmaceutical Quality Assurance",
    duration: "2 Years (4 Semesters)",
    eligibility: "B.Pharm degree from a PCI-approved institution.",
    entrance_exam: "GPAT / PGCET",
    career_opportunities: "Formulation Scientist, Regulatory Affairs Manager, Clinical Trials Lead.",
  },
  {
    id: "mu-bba",
    school_name: "Management",
    title: "BBA / BBA (Hons.)",
    degree_level: "UG",
    specialization:
      "Business Analytics, Digital Marketing, International Business, Aviation, Hospitality & Tourism, Global Business Management",
    duration: "3 Years / 4 Years (Hons.)",
    eligibility: "10+2 in any stream from a recognized board.",
    entrance_exam: "University Merit / Personal Interview",
    career_opportunities: "Business Analyst, Marketing Executive, Operations Manager, Entrepreneur.",
  },
  {
    id: "mu-mba",
    school_name: "Management",
    title: "MBA (Master of Business Administration)",
    degree_level: "PG",
    specialization: "General Management, Business Analytics, International / Global Business, Finance, Marketing & HR",
    duration: "2 Years (4 Semesters)",
    eligibility: "Bachelor's degree in any discipline with minimum 50% marks (45% reserved).",
    entrance_exam: "CMAT / CAT / MAT / University Entrance",
    career_opportunities: "Management Consultant, Investment Banker, Product Manager, HR Business Partner.",
  },
  {
    id: "mu-bca",
    school_name: "Computer Applications",
    title: "BCA & B.Sc. (IT)",
    degree_level: "UG",
    specialization: "Computer Applications, Information Technology, Software Development",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream.",
    entrance_exam: "University Merit",
    career_opportunities: "Software Developer, Web/Mobile App Developer, System Administrator.",
  },
  {
    id: "mu-mca",
    school_name: "Computer Applications",
    title: "MCA (Master of Computer Applications)",
    degree_level: "PG",
    specialization: "Advanced Software Engineering & Cloud Computing",
    duration: "2 Years (4 Semesters)",
    eligibility: "BCA / B.Sc. (CS/IT) or Bachelor's degree with Mathematics at 10+2 or graduation.",
    entrance_exam: "CMAT / ACPC Merit",
    career_opportunities: "Full-Stack Developer, DevOps Engineer, Database Architect.",
  },
  {
    id: "mu-law",
    school_name: "Law",
    title: "B.A. LL.B. (Hons.) & B.Com. LL.B. (Hons.)",
    degree_level: "UG",
    specialization: "Constitutional Law, Corporate & Commercial Law, Criminal Law",
    duration: "5 Years (Integrated)",
    eligibility: "10+2 in any stream with minimum 45% marks (40% reserved) as per BCI norms.",
    entrance_exam: "CLAT / University Law Entrance / Merit",
    career_opportunities: "Advocate, Corporate Legal Counsel, Judicial Services, Legal Advisor.",
  },
  {
    id: "mu-llm",
    school_name: "Law",
    title: "LL.M. (Master of Laws)",
    degree_level: "PG",
    specialization: "Corporate Law, Criminal Law, Constitutional Law",
    duration: "1 Year / 2 Years",
    eligibility: "LL.B. or Integrated LL.B. degree from a BCI-recognized university.",
    entrance_exam: "CLAT PG / University Entrance",
    career_opportunities: "Senior Legal Consultant, Law Faculty, Legal Researcher.",
  },
  {
    id: "mu-bpt",
    school_name: "Physiotherapy",
    title: "BPT (Bachelor of Physiotherapy)",
    degree_level: "UG",
    specialization: "Clinical Physiotherapy & Rehabilitation",
    duration: "4.5 Years (including 6-month internship)",
    eligibility: "10+2 with Physics, Chemistry, and Biology (PCB).",
    entrance_exam: "NEET / State Medical Counselling / University Merit",
    career_opportunities: "Physiotherapist, Sports Rehabilitation Specialist, Hospital Rehab Consultant.",
  },
  {
    id: "mu-mpt",
    school_name: "Physiotherapy",
    title: "MPT (Master of Physiotherapy)",
    degree_level: "PG",
    specialization: "Orthopaedics, Neurology, Cardiopulmonary, Sports Physiotherapy",
    duration: "2 Years",
    eligibility: "BPT degree from a recognized university with completed internship.",
    entrance_exam: "University Entrance / Merit",
    career_opportunities: "Senior Clinical Physiotherapist, Sports Team Physio, Academician.",
  },
  {
    id: "mu-nursing",
    school_name: "Nursing",
    title: "B.Sc. Nursing",
    degree_level: "UG",
    specialization: "General Nursing & Clinical Care",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Chemistry, Biology (PCB) and English as per INC norms.",
    entrance_exam: "State Nursing Counselling / Merit",
    career_opportunities: "Registered Nurse, Clinical Nurse Specialist, Hospital Administrator.",
  },
  {
    id: "mu-science",
    school_name: "Science",
    title: "B.Sc. & M.Sc. Programmes",
    degree_level: "UG / PG",
    specialization: "Microbiology, Biotechnology, Chemistry, Physics, Mathematics",
    duration: "3 Years (UG) / 2 Years (PG)",
    eligibility: "10+2 Science for B.Sc.; relevant B.Sc. degree for M.Sc.",
    entrance_exam: "University Merit",
    career_opportunities: "Research Scientist, Lab Analyst, Biotech Specialist.",
  },
  {
    id: "mu-phd",
    school_name: "PhD & Research",
    title: "Ph.D. (Doctor of Philosophy)",
    degree_level: "PhD",
    specialization: "Engineering, Management, Science, Pharmacy, Law, Computer Applications",
    duration: "Minimum 3 Years",
    eligibility: "Master's degree in relevant field with minimum 55% marks (50% reserved).",
    entrance_exam: "MU-PET / UGC-NET / GATE / CSIR-NET + Interview",
    career_opportunities: "University Professor, Principal Investigator, Industrial R&D Director.",
  },
  {
    id: "mu-online",
    school_name: "Online Programmes",
    title: "UGC-DEB Approved Online Degrees (BBA, BCA, MBA, MCA)",
    degree_level: "UG / PG",
    specialization: "Online BBA, Online BCA, Online MBA, Online MCA",
    duration: "2 Years (PG) / 3 Years (UG)",
    eligibility: "10+2 for UG Online; Bachelor's degree for PG Online.",
    entrance_exam: "Direct Eligibility Verification",
    career_opportunities: "Working Professionals, Remote Tech & Management Roles.",
  },
];

export const MARWADI_COURSES: CourseRecord[] = rawCourses.map((c) => ({
  ...c,
  college_id: "col-08",
  source_url: OFFICIAL_SOURCE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const MARWADI_COURSE_FEES: CourseFeeRecord[] = MARWADI_COURSES.map((course, idx) => ({
  id: `mu-fee-${idx + 1}`,
  course_id: course.id,
  tuition_fee: "Contact MYRA Educational Services for the latest fee details.",
  fee_period: "Per Annum",
  additional_fees_note:
    "Hostel, mess, and university examination charges apply as per official Marwadi University norms. Merit & Government of Gujarat (MYSY / Digital Gujarat) scholarships available.",
  source_url: OFFICIAL_SOURCE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const MARWADI_ADMISSION_RECORD: AdmissionRecord = {
  id: "mu-adm-01",
  college_id: "col-08",
  admission_process:
    "1. Submit your enquiry on MYRA Educational Services. 2. Free 1-on-1 eligibility check & ACPC/entrance counselling. 3. Document verification & application submission. 4. Seat allotment and official university enrollment.",
  important_dates: "Admissions Open — Contact MYRA Educational Services for current cycle dates.",
  required_documents:
    "10th & 12th Mark Sheets, Graduation Mark Sheets (for PG/PhD), Entrance Scorecard (GUJCET / JEE Main / CMAT / GATE / GPAT / CLAT / NEET), Transfer & Migration Certificates, Aadhaar Card, Passport-size Photographs.",
  application_info:
    "Apply through MYRA Educational Services for guided UG, PG, Diploma, and PhD admissions at Marwadi University, Rajkot.",
  announcement_title: "Marwadi University Admissions Guidance via MYRA",
  announcement_body:
    "Enquire now through MYRA Educational Services for verified programme details, scholarship eligibility, and ACPC/university counselling support.",
  announcement_expires_at: null,
  source_url: OFFICIAL_SOURCE,
  verification_status: "Verified",
  last_updated_date: VERIFIED_DATE,
};

export const MARWADI_FACILITIES_RECORD: FacilityRecord = {
  id: "mu-fac-01",
  college_id: "col-08",
  campus_infrastructure:
    "Sprawling Wi-Fi-enabled green campus on Rajkot–Morbi Road with modern academic blocks, 800–1,000+ seat AC auditorium, 1,000+ capacity amphitheatre, central lake with jogging track, and 1,700+ CCTV cameras.",
  hostel_availability:
    "On-campus boys and girls hostels (4,500+ capacity) with AC & non-AC rooms (2 to 8-bed), hygienic mess, gym, and 24/7 security.",
  transport_availability:
    "Large fleet of buses and cars connecting Rajkot, Morbi, Gondal, Jasdan, and surrounding regions.",
  library_labs:
    "RFID-enabled central library with AR/VR books & SAMVAD, PARAM SHAVAK Supercomputer (GUJCOST), and specialized Engineering, Pharmacy, Physiotherapy, Nursing & Research labs.",
  source_url: OFFICIAL_SOURCE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
};

export const MARWADI_GALLERY_ITEMS: CollegeGalleryItem[] = [
  {
    id: "mu-gal-1",
    college_id: "col-08",
    image_url: "/images/colleges/marwadi-university/marwadi-campus-infrastructure.jpg",
    caption: "Marwadi University Campus, Gauridad, Rajkot.",
    category: "Main Campus",
    source_url: "https://www.youtube.com/watch?v=HfFs-wG2gjA",
    source_label: "Marwadi University Campus Tour",
    sort_order: 1,
  },
];

export const MARWADI_VIDEO_ITEMS: CollegeVideoItem[] = [
  {
    id: "mu-vid-1",
    college_id: "col-08",
    youtube_id: "kUa8V5Wb8F4",
    youtube_url: "https://www.youtube.com/watch?v=kUa8V5Wb8F4",
    title: "Marwadi University – Full Campus & Hostel Tour",
    category: "Campus Tour",
    description: "Explore Marwadi University's academic blocks, hostels, and campus life in Rajkot.",
    sort_order: 1,
  },
  {
    id: "mu-vid-2",
    college_id: "col-08",
    youtube_id: "HfFs-wG2gjA",
    youtube_url: "https://www.youtube.com/watch?v=HfFs-wG2gjA",
    title: "Marwadi University Rajkot – Campus Overview",
    category: "Infrastructure Tour",
    description: "Overview of Marwadi University's infrastructure, laboratories, and student facilities.",
    sort_order: 2,
  },
];
