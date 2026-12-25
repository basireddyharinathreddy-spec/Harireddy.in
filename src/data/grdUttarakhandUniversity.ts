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
const SOURCE_URL = "https://grdedu.in/";

export const GRD_SCHOOLS: AcademicSchoolRecord[] = [
  {
    id: "sch-09-eng",
    college_id: "col-09",
    name: "School of Advanced Engineering",
    short_name: "Engineering & IT",
    overview:
      "Offers industry-aligned undergraduate, postgraduate, and diploma programmes in Computer Science, Civil, Electrical, Electronics & Communication, Mechanical Engineering, and Computer Applications.",
    departments: [
      "Computer Science & Engineering",
      "Civil Engineering",
      "Electrical Engineering",
      "Electronics & Communication Engineering",
      "Mechanical Engineering",
      "Computer Applications (BCA / MCA)",
    ],
    leadership: "Dean, School of Advanced Engineering",
    facilities: [
      "Modern Computing & Programming Labs",
      "CAD/CAM & Mechanical Workshops",
      "Electronics, Electrical & Civil Testing Labs",
    ],
    laboratories: [
      "AI, Data Science & Software Engineering Lab",
      "Electrical Machines & Power Systems Lab",
      "Strength of Materials & Concrete Testing Lab",
    ],
    research_activities:
      "Applied engineering projects, NPTEL/MOOC integration, and industry-oriented technical workshops.",
    career_scope:
      "Software Engineer, Civil Structural Engineer, Electrical Systems Engineer, Embedded Engineer, Systems Analyst.",
    source_url: SOURCE_URL,
  },
  {
    id: "sch-09-bus",
    college_id: "col-09",
    name: "School of Business",
    short_name: "Business & Commerce",
    overview:
      "Develops analytical, leadership, and entrepreneurial capabilities through BBA, B.Com, BHA, MBA, M.Com, and MHA programmes.",
    departments: [
      "Business Administration (BBA / MBA)",
      "Commerce (B.Com / M.Com)",
      "Hospital Administration (BHA / MHA)",
    ],
    leadership: "Dean, School of Business",
    facilities: [
      "Case-Study Seminar Rooms",
      "Business Analytics Computing Lab",
      "Management Library & Conference Hall",
    ],
    laboratories: ["Financial & Business Analytics Lab"],
    research_activities:
      "Industry case studies, corporate seminars, and live management projects.",
    career_scope:
      "Business Analyst, Marketing Manager, Financial Analyst, Hospital Administrator, Operations Executive.",
    source_url: SOURCE_URL,
  },
  {
    id: "sch-09-pharm",
    college_id: "col-09",
    name: "School of Pharmacy & Healthcare",
    short_name: "Pharmacy & Nursing",
    overview:
      "Comprises the School of Pharmacy, School of Nursing, and School of Allied & Healthcare Professions offering B.Pharm, D.Pharm, B.Sc. Nursing, GNM, BPT, BMLS, BMRIT, and B.Optom.",
    departments: [
      "Pharmaceutical Sciences (B.Pharm / D.Pharm)",
      "Nursing Sciences (B.Sc. Nursing / GNM)",
      "Allied & Healthcare Professions (BPT / BMLS / BMRIT / BAOTT / B.Optom)",
    ],
    leadership: "Dean, Healthcare & Pharmaceutical Sciences",
    facilities: [
      "Pharmaceutics & Pharmacology Labs",
      "Nursing Skill & Clinical Simulation Labs",
      "Medical Laboratory & Optometry Clinics",
    ],
    laboratories: [
      "Pharmaceutical Chemistry & Analysis Lab",
      "Anatomy, Physiology & Clinical Nursing Lab",
      "Pathology & Diagnostic Imaging Lab",
    ],
    research_activities:
      "Formulation research, clinical training tie-ups, and community health camps.",
    career_scope:
      "Registered Pharmacist, Clinical Nurse, Physiotherapist, Medical Lab Technologist, Optometrist.",
    source_url: SOURCE_URL,
  },
  {
    id: "sch-09-law",
    college_id: "col-09",
    name: "School of Law, Agriculture, Hospitality & Media",
    short_name: "Law, Agri & Liberal Studies",
    overview:
      "Multidisciplinary schools covering Legal Studies (LL.M / Law), Smart Agriculture, Hospitality & Tourism (BHM / MHM), and Modern Media & Liberal Studies (BA / MA JMC).",
    departments: [
      "School of Law",
      "School of Smart Agriculture",
      "School of Hospitality and Tourism",
      "School of Modern Media and Liberal Studies",
    ],
    leadership: "Deans of Multidisciplinary Schools",
    facilities: [
      "Moot Court Hall",
      "Training Kitchen, Bakery & Mock Guest Suite",
      "Media Studio & Agricultural Experimental Plots",
    ],
    laboratories: [
      "Media Production & Journalism Studio",
      "Soil Science & Agronomy Lab",
      "Hospitality Front Office & F&B Service Lab",
    ],
    research_activities:
      "Legal aid clinics, sustainable farming trials, and media production workshops.",
    career_scope:
      "Legal Associate, Hotel & Tourism Manager, Journalist, Agricultural Officer, Content Strategist.",
    source_url: SOURCE_URL,
  },
];

interface GrdCourseInput {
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

const GRD_COURSE_INPUTS: GrdCourseInput[] = [
  {
    id: "crs-09-btech-cse",
    schoolId: "sch-09-eng",
    schoolName: "School of Advanced Engineering",
    title: "B.Tech Computer Science & Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Computer Science, AI & ML, Data Science, Cyber Security",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Mathematics and Chemistry/CS with minimum 45%–50% aggregate.",
    entranceExam: "Merit / JEE Main / State Counselling (Information currently unavailable for specific cutoffs. Contact MYRA for guidance.)",
    tuitionFee: "₹60,000 per semester (approx. ₹1,20,000/year indicative academic fee)",
    feePeriod: "Per Semester",
    careers: "Software Engineer, AI/ML Engineer, Data Analyst, Cloud Developer.",
  },
  {
    id: "crs-09-btech-civil",
    schoolId: "sch-09-eng",
    schoolName: "School of Advanced Engineering",
    title: "B.Tech Civil Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Structural, Transportation & Construction Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Mathematics and Chemistry as per university norms.",
    entranceExam: "Merit / JEE Main",
    tuitionFee: "₹60,000 per semester (indicative academic fee; confirm exact schedule via MYRA)",
    feePeriod: "Per Semester",
    careers: "Civil Engineer, Structural Designer, Site & Infrastructure Manager.",
  },
  {
    id: "crs-09-btech-ece",
    schoolId: "sch-09-eng",
    schoolName: "School of Advanced Engineering",
    title: "B.Tech Electronics & Communication Engineering",
    degreeLevel: "Undergraduate",
    specialization: "VLSI, Embedded Systems & Communication Networks",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Mathematics and Chemistry/Electronics.",
    entranceExam: "Merit / JEE Main",
    tuitionFee: "₹60,000 per semester (indicative academic fee; confirm exact schedule via MYRA)",
    feePeriod: "Per Semester",
    careers: "Embedded Engineer, Telecom Engineer, Hardware Design Engineer.",
  },
  {
    id: "crs-09-btech-ee",
    schoolId: "sch-09-eng",
    schoolName: "School of Advanced Engineering",
    title: "B.Tech Electrical Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Power Systems, Control & Automation",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Mathematics and Chemistry.",
    entranceExam: "Merit / JEE Main",
    tuitionFee: "₹60,000 per semester (indicative academic fee; confirm exact schedule via MYRA)",
    feePeriod: "Per Semester",
    careers: "Electrical Engineer, Power Grid Specialist, Automation Engineer.",
  },
  {
    id: "crs-09-btech-mech",
    schoolId: "sch-09-eng",
    schoolName: "School of Advanced Engineering",
    title: "B.Tech Mechanical Engineering",
    degreeLevel: "Undergraduate",
    specialization: "Thermal, Manufacturing & CAD/CAM",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Mathematics and Chemistry.",
    entranceExam: "Merit / JEE Main",
    tuitionFee: "₹60,000 per semester (indicative academic fee; confirm exact schedule via MYRA)",
    feePeriod: "Per Semester",
    careers: "Mechanical Engineer, Automotive Designer, Production Manager.",
  },
  {
    id: "crs-09-bca",
    schoolId: "sch-09-eng",
    schoolName: "School of Advanced Engineering",
    title: "BCA (Bachelor in Computer Application)",
    degreeLevel: "Undergraduate",
    specialization: "Software Development, Web & Database Systems",
    duration: "3–4 Years (as per NEP structure)",
    eligibility: "10+2 in any stream from a recognized board.",
    entranceExam: "Merit-based admission",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Semester",
    careers: "Software Developer, Web Developer, System Administrator.",
  },
  {
    id: "crs-09-bba",
    schoolId: "sch-09-bus",
    schoolName: "School of Business",
    title: "BBA (Bachelor of Business Administration)",
    degreeLevel: "Undergraduate",
    specialization: "Marketing, Finance, HR & Business Operations",
    duration: "3–4 Years",
    eligibility: "10+2 in any stream from a recognized board.",
    entranceExam: "Merit-based admission",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Semester",
    careers: "Management Trainee, Marketing Executive, Business Analyst.",
  },
  {
    id: "crs-09-bcom",
    schoolId: "sch-09-bus",
    schoolName: "School of Business",
    title: "B.Com (Bachelor of Commerce)",
    degreeLevel: "Undergraduate",
    specialization: "Accounting, Taxation & Corporate Finance",
    duration: "3–4 Years",
    eligibility: "10+2 from a recognized board.",
    entranceExam: "Merit-based admission",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Semester",
    careers: "Accountant, Tax Consultant, Banking Associate.",
  },
  {
    id: "crs-09-bpharm",
    schoolId: "sch-09-pharm",
    schoolName: "School of Pharmacy & Healthcare",
    title: "B.Pharm (Bachelor of Pharmacy)",
    degreeLevel: "Undergraduate",
    specialization: "Pharmaceutics, Pharmacology & Pharmaceutical Chemistry",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry and Biology/Mathematics.",
    entranceExam: "Merit / State Pharmacy Counselling",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Semester",
    careers: "Pharmacist, Quality Control Analyst, Regulatory Affairs Executive.",
  },
  {
    id: "crs-09-bsc-nursing",
    schoolId: "sch-09-pharm",
    schoolName: "School of Pharmacy & Healthcare",
    title: "B.Sc. Nursing",
    degreeLevel: "Undergraduate",
    specialization: "Clinical Nursing & Community Healthcare",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Chemistry, Biology and English.",
    entranceExam: "University / State Nursing Entrance",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Registered Nurse, Clinical Educator, Hospital Nursing Officer.",
  },
  {
    id: "crs-09-bpt",
    schoolId: "sch-09-pharm",
    schoolName: "School of Pharmacy & Healthcare",
    title: "Bachelor of Physiotherapy (BPT)",
    degreeLevel: "Undergraduate",
    specialization: "Musculoskeletal, Neurological & Sports Rehabilitation",
    duration: "4.5–5 Years (including clinical internship)",
    eligibility: "10+2 with Physics, Chemistry and Biology.",
    entranceExam: "Merit-based admission",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Physiotherapist, Sports Rehab Specialist, Clinical Practitioner.",
  },
  {
    id: "crs-09-mba",
    schoolId: "sch-09-bus",
    schoolName: "School of Business",
    title: "MBA (Master of Business Administration)",
    degreeLevel: "Postgraduate",
    specialization: "Finance, Marketing, HR & Operations",
    duration: "2 Years (4 Semesters)",
    eligibility: "Bachelor's degree in any discipline with minimum 50% marks (45% for reserved categories).",
    entranceExam: "Merit / CAT / MAT / UKSEE",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Semester",
    careers: "Corporate Manager, Financial Consultant, Product Manager.",
  },
  {
    id: "crs-09-mca",
    schoolId: "sch-09-eng",
    schoolName: "School of Advanced Engineering",
    title: "MCA (Master of Computer Applications)",
    degreeLevel: "Postgraduate",
    specialization: "Enterprise Software, Cloud & Data Systems",
    duration: "2 Years (4 Semesters)",
    eligibility: "BCA / B.Sc. (CS/IT) or Bachelor's degree with Mathematics at 10+2 or graduation level.",
    entranceExam: "Merit / University Counselling",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Semester",
    careers: "Software Architect, Full Stack Developer, Cloud Engineer.",
  },
  {
    id: "crs-09-mtech-cse",
    schoolId: "sch-09-eng",
    schoolName: "School of Advanced Engineering",
    title: "M.Tech Computer Science & Engineering",
    degreeLevel: "Postgraduate",
    specialization: "Advanced Computing, AI & Distributed Systems",
    duration: "2 Years (4 Semesters)",
    eligibility: "B.Tech / B.E. in CSE/IT or equivalent with minimum 50%–55% marks.",
    entranceExam: "Merit / GATE",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Semester",
    careers: "Senior R&D Engineer, Systems Architect, Academic Researcher.",
  },
  {
    id: "crs-09-llm",
    schoolId: "sch-09-law",
    schoolName: "School of Law, Agriculture, Hospitality & Media",
    title: "LL.M (Master of Laws)",
    degreeLevel: "Postgraduate",
    specialization: "Constitutional, Corporate & Criminal Law",
    duration: "2 Years",
    eligibility: "LL.B or integrated Law degree from a recognized university.",
    entranceExam: "Merit-based admission",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Legal Counsel, Advocate, Law Faculty, Judicial Services Aspirant.",
  },
  {
    id: "crs-09-dpharm",
    schoolId: "sch-09-pharm",
    schoolName: "School of Pharmacy & Healthcare",
    title: "D.Pharm (Diploma in Pharmacy)",
    degreeLevel: "Diploma",
    specialization: "Retail & Hospital Pharmacy Practice",
    duration: "2 Years",
    eligibility: "10+2 with Physics, Chemistry and Biology/Mathematics.",
    entranceExam: "Merit / State Diploma Counselling",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Licensed Pharmacist, Hospital Dispenser, Medical Representative.",
  },
  {
    id: "crs-09-diploma-eng",
    schoolId: "sch-09-eng",
    schoolName: "School of Advanced Engineering",
    title: "Diploma in Engineering (Polytechnic)",
    degreeLevel: "Diploma",
    specialization: "Civil, Mechanical, Electrical & Computer Science",
    duration: "3 Years",
    eligibility: "10th Pass from a recognized board (or 10+2 for lateral entry).",
    entranceExam: "Merit / State Polytechnic Counselling",
    tuitionFee: "Information currently unavailable. Contact MYRA for guidance.",
    feePeriod: "Per Year",
    careers: "Junior Engineer, Technical Supervisor, Lateral Entry to B.Tech.",
  },
];

export const GRD_COURSES: CourseRecord[] = GRD_COURSE_INPUTS.map((c) => ({
  id: c.id,
  college_id: "col-09",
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

export const GRD_COURSE_FEES: CourseFeeRecord[] = GRD_COURSE_INPUTS.map((c) => ({
  id: `fee-${c.id}`,
  course_id: c.id,
  tuition_fee: c.tuitionFee,
  fee_period: c.feePeriod,
  additional_fees_note:
    "One-time application (~₹1,200), admission (~₹7,500), and uniform (~₹7,500) charges may apply during initial enrolment as per official fee norms.",
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const GRD_ADMISSION_RECORD: AdmissionRecord = {
  id: "adm-09",
  college_id: "col-09",
  admission_process:
    "Admissions to GRD Uttarakhand University are conducted on merit and applicable entrance test scores (JEE Main, CAT/MAT, State Counselling). Through MYRA Educational Services, students receive free counselling, eligibility verification, scholarship assessment, and complete application support.",
  important_dates:
    "Admissions open for the 2026–27 academic cycle. Contact MYRA for exact counselling and seat-allotment deadlines.",
  required_documents:
    "10th & 12th Mark Sheets and Passing Certificates; Graduation Mark Sheets (for PG); Transfer/Migration Certificate; Character & Domicile Certificate (if claiming state scholarship); Aadhaar Card & Passport-size Photographs.",
  application_info:
    "Submit your enquiry through MYRA Educational Services for verified eligibility checks, scholarship assessment, and guided admission support. Entrance Exams: JEE Main, CAT, MAT, State Counselling & Merit Screening.",
  announcement_title: "2026–27 Admissions Open via MYRA Counselling",
  announcement_body:
    "Undergraduate, Postgraduate, and Diploma admissions for 2026–27 are open across all 9 schools at GRD Uttarakhand University, Dehradun.",
  announcement_expires_at: null,
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_updated_date: VERIFIED_DATE,
};

export const GRD_FACILITIES_RECORD: FacilityRecord = {
  id: "fac-09",
  college_id: "col-09",
  campus_infrastructure:
    "14-acre lush green campus along Rajpur Road in the foothills of Mussoorie with smart classrooms, auditoriums, sports grounds, and student clubs.",
  hostel_availability:
    "Separate boys' and girls' on-campus hostels with Single Bed (~₹1,25,000/yr), Two Bed (~₹1,10,000/yr), and Three Bed (~₹95,000/yr) options, 24/7 CCTV security, Wi-Fi, laundry, gymnasium, and veg/non-veg mess.",
  transport_availability:
    "Campus transport connectivity across Dehradun and nearby routes (contact MYRA for route details).",
  library_labs:
    "Central and departmental libraries; dedicated computer centres, engineering workshops, pharmacy & nursing simulation labs, media studio, moot court, and hospitality training kitchens.",
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
};

export const GRD_GALLERY_ITEMS: CollegeGalleryItem[] = [
  {
    id: "gal-09-1",
    college_id: "col-09",
    image_url: "/images/grd/campus-hero.webp",
    caption: "GRD Uttarakhand University Campus, Rajpur Road, Dehradun",
    category: "Main Campus",
    source_url: SOURCE_URL,
    source_label: "GRD Uttarakhand University Official",
    sort_order: 1,
  },
  {
    id: "gal-09-2",
    college_id: "col-09",
    image_url: "/images/grd/school-engineering.webp",
    caption: "School of Advanced Engineering & Computing Facilities",
    category: "Academic Blocks",
    source_url: SOURCE_URL,
    source_label: "GRD Uttarakhand University Official",
    sort_order: 2,
  },
  {
    id: "gal-09-3",
    college_id: "col-09",
    image_url: "/images/grd/school-business.webp",
    caption: "School of Business & Management Studies",
    category: "Academic Blocks",
    source_url: SOURCE_URL,
    source_label: "GRD Uttarakhand University Official",
    sort_order: 3,
  },
  {
    id: "gal-09-4",
    college_id: "col-09",
    image_url: "/images/grd/school-pharmacy.webp",
    caption: "School of Pharmacy & Research Laboratories",
    category: "Laboratories",
    source_url: SOURCE_URL,
    source_label: "GRD Uttarakhand University Official",
    sort_order: 4,
  },
  {
    id: "gal-09-5",
    college_id: "col-09",
    image_url: "/images/grd/school-nursing.webp",
    caption: "School of Nursing & Clinical Skill Labs",
    category: "Laboratories",
    source_url: SOURCE_URL,
    source_label: "GRD Uttarakhand University Official",
    sort_order: 5,
  },
  {
    id: "gal-09-6",
    college_id: "col-09",
    image_url: "/images/grd/school-law.webp",
    caption: "School of Law & Moot Court Training",
    category: "Academic Blocks",
    source_url: SOURCE_URL,
    source_label: "GRD Uttarakhand University Official",
    sort_order: 6,
  },
  {
    id: "gal-09-7",
    college_id: "col-09",
    image_url: "/images/grd/school-hospitality.webp",
    caption: "School of Hospitality & Tourism Training",
    category: "Student Life",
    source_url: SOURCE_URL,
    source_label: "GRD Uttarakhand University Official",
    sort_order: 7,
  },
  {
    id: "gal-09-8",
    college_id: "col-09",
    image_url: "/images/grd/school-agriculture.webp",
    caption: "School of Smart Agriculture & Field Studies",
    category: "Campus Infrastructure",
    source_url: SOURCE_URL,
    source_label: "GRD Uttarakhand University Official",
    sort_order: 8,
  },
];

export const GRD_VIDEO_ITEMS: CollegeVideoItem[] = [];

export const GRD_COLLEGE_RECORD: CollegeRecord = {
  id: "col-09",
  slug: "grd-uttarakhand-university",
  name: "GRD Uttarakhand University",
  location: "Dehradun, Uttarakhand, India",
  institution_type: "Private Multidisciplinary University (Est. 1989 Legacy)",
  logo_url: "/images/grd/logo.svg",
  campus_image_url: "/images/grd/campus-hero.webp",
  short_description:
    "Established on a 14-acre green campus along Rajpur Road in the foothills of Mussoorie, Dehradun, offering multidisciplinary Diploma to Ph.D. programmes across Engineering, Business, Pharmacy, Nursing, Law, and Agriculture.",
  about_text:
    "GRD Uttarakhand University (formerly GRD Institute of Management and Technology) was founded in 1989 by the Guru Ram Dass Educational Trust (Regd.), New Delhi, in honour of Shri Guru Ram Dass Ji. Situated on Rajpur Road, Dehradun in the scenic foothills of Mussoorie, the university combines over 37 years of educational heritage with 9 specialized academic schools offering Diploma, Undergraduate, Postgraduate, and Doctoral programmes.",
  affiliation_accreditation:
    "Private University (Uttarakhand) | Legacy Constituent Approvals: AICTE, PCI, INC/State Nursing & Pearson UK BTEC/HND Centre",
  placement_info:
    "Dedicated Training & Placement Cell providing 100% placement assistance through aptitude training, mock interviews, live projects, and corporate recruitment drives (does not constitute guaranteed job placement).",
  contact_email: "",
  contact_phone: "",
  website_url: "",
  address: "214, Rajpur Road, Dehradun – 248009, Uttarakhand, India",
  source_url: SOURCE_URL,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
  is_featured: true,
  status: "published",
  updated_at: VERIFIED_DATE,
  university_details: {
    established_year: "1989 (Guru Ram Dass Educational Trust) · University Legacy",
    founder_management: "Guru Ram Dass Educational Trust (Regd.), New Delhi",
    campus_area: "14 Acres · Rajpur Road, Foothills of Mussoorie, Dehradun",
    vision_mission:
      "To nurture students into skilled professionals and ethical leaders through industry-driven curricula, qualified faculty, and a safe, supportive campus environment.",
    milestones: [
      "Founded in 1989 with 37+ years of educational experience in Dehradun.",
      "9 multidisciplinary academic schools offering Diploma to Ph.D. programmes.",
      "Recognized Pearson Education (UK) approved centre for HND/BTEC pathways.",
      "Merit-based, Uttarakhand Domicile, Hill States, Girl Child, and Defence scholarships.",
    ],
    schools: GRD_SCHOOLS,
    scholarships: [
      {
        name: "Merit-Based Tuition Waiver (90%+)",
        waiver: "40% Tuition Fee Waiver",
        criteria: "90% and above aggregate in qualifying examination.",
        retention: "First-year tuition waiver; continuation subject to university academic norms.",
      },
      {
        name: "Merit-Based Tuition Waiver (80%–89.9%)",
        waiver: "30% Tuition Fee Waiver",
        criteria: "80% to 89.9% aggregate in qualifying examination.",
        retention: "Subject to university continuation policy.",
      },
      {
        name: "Merit-Based Tuition Waiver (70%–79.9%)",
        waiver: "20% Tuition Fee Waiver",
        criteria: "70% to 79.9% aggregate in qualifying examination.",
        retention: "Subject to university continuation policy.",
      },
      {
        name: "Uttarakhand & Hill States Domicile",
        waiver: "10% Tuition Fee Waiver",
        criteria: "Domicile of Uttarakhand, HP, J&K, Northeastern states, or Nepal.",
        retention: "Valid domicile documentation required at admission.",
      },
      {
        name: "Girl Student & Defence Wards Concession",
        waiver: "5% Tuition Fee Waiver",
        criteria: "Applicable to female students and wards of defence personnel.",
        retention: "Verified supporting documents required.",
      },
    ],
    hostel_fees_detail:
      "Annual hostel fees: Single Bed ~₹1,25,000/yr | Two Bed (Double Sharing) ~₹1,10,000/yr | Three Bed (Triple Sharing) ~₹95,000/yr (inclusive of mess & core amenities; confirm current year availability via MYRA).",
    mess_transport_detail:
      "Hygienic on-campus mess serving vegetarian and non-vegetarian meals; transport connectivity across Dehradun.",
    placements: {
      year: "2025–26",
      highest_international: "Information currently unavailable. Contact MYRA for guidance.",
      highest_domestic: "Information currently unavailable. Contact MYRA for guidance.",
      average_package: "₹3.0 LPA – ₹5.0 LPA (indicative reported range)",
      recruiters_count: "Active IT, Core, Healthcare & Corporate Recruiters",
      top_recruiters: [
        "TCS",
        "Infosys",
        "Wipro",
        "Amazon",
        "HCL",
        "Accenture",
      ],
      career_support:
        "Training & Placement Cell provides 100% placement assistance including aptitude training, resume workshops, mock interviews, and industrial visits—distinct from guaranteed employment.",
      source_note: "Compiled from official grdedu.in disclosures and verified placement summaries.",
    },
    facilities_detail: [
      {
        title: "14-Acre Mussoorie Foothills Campus",
        description: "Lush green, safe academic campus on Rajpur Road, Dehradun with smart classrooms and auditoriums.",
      },
      {
        title: "Central & Departmental Libraries",
        description: "Well-stocked physical volumes, reference sections, and digital learning access.",
      },
      {
        title: "Specialized Engineering, Pharmacy & Media Labs",
        description: "Computing centres, pharmacy labs, clinical nursing skill labs, moot court, and media studio.",
      },
      {
        title: "Separate Boys' & Girls' Hostels",
        description: "Single, double, and triple-sharing rooms with 24/7 CCTV, Wi-Fi, gym, and laundry.",
      },
      {
        title: "Sports & Fitness Zones",
        description: "Outdoor grounds, indoor games, and student recreation clubs.",
      },
      {
        title: "NPTEL & MOOC Integration",
        description: "Structured online certification pathways alongside core university degrees.",
      },
    ],
    grievance_antiragging: {
      grm_info: "Structured Student Grievance Redressal & Anti-Ragging Committee on campus.",
      helpline: "Contact MYRA Educational Services for verified admission & support guidance.",
      email: "MYRA Counselling Desk",
      anti_ragging_chair: "GRD University Anti-Ragging Committee",
    },
    research_collaborations:
      "NPTEL/MOOC academic integration, Pearson UK BTEC/HND global pathways, and industry-academia workshops.",
    faqs: [
      {
        question: "Where is GRD Uttarakhand University located?",
        answer:
          "GRD Uttarakhand University is located at 214, Rajpur Road, Dehradun – 248009, Uttarakhand, in the foothills of Mussoorie.",
      },
      {
        question: "What scholarships are available at GRD Uttarakhand University?",
        answer:
          "GRD offers merit-based tuition waivers (10% to 40% based on qualifying exam percentages), 10% domicile waivers for Uttarakhand and Hill States, and 5% concessions for girl students and wards of defence personnel.",
      },
      {
        question: "Are hostel facilities available on campus?",
        answer:
          "Yes, separate on-campus hostels for boys and girls are available with single, two-bed, and three-bed sharing options, 24/7 security, Wi-Fi, gym, and veg/non-veg mess.",
      },
      {
        question: "How can I apply to GRD Uttarakhand University through MYRA?",
        answer:
          "Submit the MYRA Student Enquiry Form on this page. Our counsellors will verify your eligibility, share the latest course-wise fee schedule, assess scholarship eligibility, and guide your admission end-to-end.",
      },
    ],
    services_matrix: [],
  },
};
