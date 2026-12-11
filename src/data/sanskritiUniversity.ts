import type {
  AcademicSchoolRecord,
  AdmissionRecord,
  CollegeGalleryItem,
  CollegeRecord,
  CollegeVideoItem,
  CourseFeeRecord,
  CourseRecord,
  FacilityRecord,
  ScholarshipSlab,
} from "@/types/platform";

const VERIFIED_DATE = "2026-12-05";
const OFFICIAL_SITE = "https://www.sanskriti.edu.in/";
const FEES_SOURCE =
  "https://www.sanskriti.edu.in/admissions/eligibilty-and-fee-structure.php";
const YT_CHANNEL = "https://www.youtube.com/channel/UCRNnr6lTknD_koiBrIzo32w";

export const SANSKRITI_SCHOLARSHIPS: ScholarshipSlab[] = [
  {
    name: "Merit-Based Academic Scholarship",
    waiver: "Up to 100% Tuition Fee Waiver (as per University norms)",
    criteria:
      "Awarded based on Class XII / qualifying examination percentage and university scholarship policy.",
    retention: "Subject to maintaining minimum attendance and academic CGPA.",
  },
  {
    name: "CUET / National Entrance Merit Scholarship",
    waiver: "Applicable Tuition Fee Concession",
    criteria:
      "Based on valid CUET / JEE Main percentile as notified in the 2026–27 Admission Policy.",
    retention: "Verified at the time of admission counselling.",
  },
];

export const SANSKRITI_SCHOOLS: AcademicSchoolRecord[] = [
  {
    id: "sch-03-btech",
    college_id: "col-03",
    name: "School of Engineering & Information Technology (B.Tech)",
    short_name: "B.TECH",
    overview:
      "Offering industry-aligned B.Tech programmes across Computer Science, AI & ML (Nxtwave & Coding Pro), Cyber Security (CYBERDOJO), Prompt Engineering (PixelPOP), Aeronautical (MH COCPIT), Mechatronics, Electric Vehicles, ECE, Mechanical, Civil, and Electrical Engineering.",
    departments: [
      "Department of Computer Science & Engineering",
      "Department of Electronics & Communication Engineering",
      "Department of Mechanical, Mechatronics & EV Engineering",
      "Department of Civil & Electrical Engineering",
      "Department of Aeronautical Engineering",
    ],
    leadership: "Dean & Faculty of Engineering & IT, Sanskriti University",
    facilities: [
      "AI, Machine Learning & Data Science Computing Labs",
      "Cyber Security & Ethical Hacking Sandbox (CYBERDOJO)",
      "Electric Vehicles & Mechatronics Prototyping Workshop",
      "Aeronautical & Structural Engineering Labs",
    ],
    laboratories: [
      "High-Performance AI & Prompt Engineering Lab",
      "Embedded Systems, VLSI & ECE Lab",
      "CAD/CAM, Robotics & EV Powertrain Lab",
      "Material Testing & Surveying Civil Lab",
    ],
    research_activities:
      "6th Ranked in India for highest patent applications filed (Ministry of Commerce & Industry); Institution Innovation Council (IIC) under Ministry of Education.",
    career_scope:
      "Software Engineer, AI/ML Engineer, Cyber Security Analyst, EV Systems Engineer, Aerospace Engineer, Civil & Mechanical Project Lead.",
    source_url: FEES_SOURCE,
  },
  {
    id: "sch-03-bca",
    college_id: "col-03",
    name: "School of Computer Applications (BCA)",
    short_name: "BCA",
    overview:
      "Industry 5.0-oriented BCA programmes in collaboration with Coding Pro, Cyberdojo, and PixelPOP—covering General BCA, AI & ML, Data Science, Cyber Security, AWS Cloud Infrastructure, and AI Content Strategy & Digital Transformation.",
    departments: ["Department of Computer Applications"],
    leadership: "Head & Faculty of Computer Applications, Sanskriti University",
    facilities: [
      "Cloud Infrastructure & AWS Sandbox Labs",
      "Cyber Security & Network Defense Studio",
      "Full Stack & AI Application Development Labs",
    ],
    laboratories: [
      "AWS Cloud & DevOps Computing Lab",
      "Python, AI & Data Science Studio",
      "Cyberdojo Security & Forensics Lab",
    ],
    research_activities:
      "Applied software engineering, cloud-native architectures, generative AI workflows, and industry hackathons.",
    career_scope:
      "Software Developer, Cloud Infrastructure Associate, Cyber Security Analyst, Data Analyst, and Digital Transformation Specialist.",
    source_url: FEES_SOURCE,
  },
];

interface SanskritiCourseSpec {
  id: string;
  schoolId: string;
  schoolName: string;
  department: string;
  title: string;
  degree: "B.Tech" | "BCA";
  specialization: string;
  duration: string;
  eligibility: string;
  annualFee: number | null;
  subjects: string;
  careers: string;
  internships: string;
}

const COURSE_SPECS: SanskritiCourseSpec[] = [
  // B.TECH SPECIALISATIONS
  {
    id: "crs-03-btech-cse",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Computer Science & Engineering",
    title: "B.Tech Computer Science & Engineering",
    degree: "B.Tech",
    specialization: "Computer Science & Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "Data Structures, Algorithms, Operating Systems, DBMS, Computer Networks, Cloud & Software Engineering.",
    careers: "Software Engineer, Full Stack Developer, Systems Architect, Cloud Engineer.",
    internships: "Industry-integrated software engineering internships & capstone projects.",
  },
  {
    id: "crs-03-btech-aiml",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Computer Science & Engineering",
    title: "B.Tech CSE – Artificial Intelligence & Machine Learning (Nxtwave / Coding Pro)",
    degree: "B.Tech",
    specialization: "Artificial Intelligence & Machine Learning (Nxtwave / Coding Pro Collaboration)",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "Machine Learning, Deep Neural Networks, Computer Vision, NLP, MLOps & Python.",
    careers: "AI/ML Engineer, Applied Data Scientist, Computer Vision Engineer.",
    internships: "Nxtwave & Coding Pro mentored AI product sprints and internships.",
  },
  {
    id: "crs-03-btech-aids",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Computer Science & Engineering",
    title: "B.Tech CSE – Artificial Intelligence & Data Science (Nxtwave / Coding Pro)",
    degree: "B.Tech",
    specialization: "Artificial Intelligence & Data Science (Nxtwave / Coding Pro Collaboration)",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "Statistical Modelling, Big Data Analytics, Deep Learning, Data Visualization & AI Systems.",
    careers: "Data Scientist, AI Analyst, Business Intelligence & Big Data Engineer.",
    internships: "Industry-linked analytics & data engineering internships.",
  },
  {
    id: "crs-03-btech-prompt",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Computer Science & Engineering",
    title: "B.Tech CSE – AI & Prompt Engineering (PixelPOP)",
    degree: "B.Tech",
    specialization: "AI & Prompt Engineering (PixelPOP Collaboration)",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "Generative AI, LLM Prompt Engineering, AI Workflows, Multimodal Systems & Software Design.",
    careers: "Prompt Engineer, Generative AI Developer, AI Solutions Architect.",
    internships: "PixelPOP collaborative Generative AI & creative-tech internships.",
  },
  {
    id: "crs-03-btech-cyber",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Computer Science & Engineering",
    title: "B.Tech Cyber Security (CYBERDOJO)",
    degree: "B.Tech",
    specialization: "Cyber Security (CYBERDOJO Collaboration)",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "Ethical Hacking, Cryptography, Network Defense, Digital Forensics & Cloud Security.",
    careers: "Cyber Security Analyst, Penetration Tester, SOC Engineer.",
    internships: "CYBERDOJO live cyber-range labs & security operations internships.",
  },
  {
    id: "crs-03-btech-ece",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Electronics & Communication Engineering",
    title: "B.Tech Electronics & Communication Engineering",
    degree: "B.Tech",
    specialization: "Electronics & Communication Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "Analog & Digital Electronics, VLSI, Embedded Systems, Signal Processing & Wireless Communication.",
    careers: "VLSI Engineer, Embedded Systems Developer, Telecom Engineer.",
    internships: "Semiconductor, Telecom & Embedded Hardware Internships.",
  },
  {
    id: "crs-03-btech-mech",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Mechanical, Mechatronics & EV Engineering",
    title: "B.Tech Mechanical Engineering",
    degree: "B.Tech",
    specialization: "Mechanical Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "Thermodynamics, Fluid Mechanics, Machine Design, CAD/CAM & Manufacturing Technology.",
    careers: "Mechanical Design Engineer, Production Manager, Thermal Systems Engineer.",
    internships: "Automotive & Industrial Manufacturing Plant Internships.",
  },
  {
    id: "crs-03-btech-mecha",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Mechanical, Mechatronics & EV Engineering",
    title: "B.Tech Mechatronics",
    degree: "B.Tech",
    specialization: "Mechatronics & Automation",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "PLC/SCADA, Industrial Robotics, Sensors & Actuators, Control Systems.",
    careers: "Mechatronics Engineer, Robotics & Automation Specialist.",
    internships: "Automated Manufacturing & Robotics Lab Internships.",
  },
  {
    id: "crs-03-btech-ev",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Mechanical, Mechatronics & EV Engineering",
    title: "B.Tech Electric Vehicles (EV)",
    degree: "B.Tech",
    specialization: "Electric Vehicles & E-Mobility",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "EV Powertrain, Battery Management Systems (BMS), Power Electronics & Charging Infrastructure.",
    careers: "EV Powertrain Engineer, BMS Specialist, E-Mobility Systems Designer.",
    internships: "EV Manufacturing & Battery Testing R&D Internships.",
  },
  {
    id: "crs-03-btech-civil",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Civil & Electrical Engineering",
    title: "B.Tech Civil Engineering",
    degree: "B.Tech",
    specialization: "Civil Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "Structural Analysis, Geotechnical Engineering, Transportation, Surveying & Environmental Engineering.",
    careers: "Structural Engineer, Infrastructure Project Manager, Urban Planner.",
    internships: "Infrastructure & Construction Engineering Field Internships.",
  },
  {
    id: "crs-03-btech-ee",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Civil & Electrical Engineering",
    title: "B.Tech Electrical Engineering",
    degree: "B.Tech",
    specialization: "Electrical Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "Power Systems, Electrical Machines, Control Systems, Smart Grids & Renewable Power.",
    careers: "Power Systems Engineer, Electrical Design Engineer, Grid Operations Lead.",
    internships: "Power Generation, Substation & Industrial Electrical Internships.",
  },
  {
    id: "crs-03-btech-aero",
    schoolId: "sch-03-btech",
    schoolName: "School of Engineering & Information Technology (B.Tech)",
    department: "Department of Aeronautical Engineering",
    title: "B.Tech Aeronautical Engineering (MH COCPIT)",
    degree: "B.Tech",
    specialization: "Aeronautical Engineering (MH COCPIT Collaboration)",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics & Mathematics + Chemistry/CS/IT with minimum 50% marks (40% reserved).",
    annualFee: 130000,
    subjects: "Aerodynamics, Aircraft Propulsion, Flight Mechanics, Avionics & Aircraft Structures.",
    careers: "Aeronautical Engineer, Aircraft Maintenance & Design Specialist.",
    internships: "MH COCPIT Aviation & Aerospace Industry Training.",
  },

  // BCA SPECIALISATIONS
  {
    id: "crs-03-bca-gen",
    schoolId: "sch-03-bca",
    schoolName: "School of Computer Applications (BCA)",
    department: "Department of Computer Applications",
    title: "BCA General (Industry 5.0 Oriented)",
    degree: "BCA",
    specialization: "Computer Applications (Industry 5.0)",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream with minimum 50% marks in aggregate.",
    annualFee: 80000,
    subjects: "C/C++, Java, Python, Web Development, DBMS, Software Engineering & Cloud Basics.",
    careers: "Software Developer, Web Developer, System Analyst, QA Engineer.",
    internships: "IT Services & Software Development Internships.",
  },
  {
    id: "crs-03-bca-aiml",
    schoolId: "sch-03-bca",
    schoolName: "School of Computer Applications (BCA)",
    department: "Department of Computer Applications",
    title: "BCA – Artificial Intelligence & Machine Learning",
    degree: "BCA",
    specialization: "Artificial Intelligence & Machine Learning",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream with minimum 50% marks in aggregate.",
    annualFee: 80000,
    subjects: "Python Programming, Machine Learning Foundations, Neural Networks & Applied AI.",
    careers: "Junior AI Developer, ML Associate, Python Software Engineer.",
    internships: "Applied AI & Software Lab Internships.",
  },
  {
    id: "crs-03-bca-ai",
    schoolId: "sch-03-bca",
    schoolName: "School of Computer Applications (BCA)",
    department: "Department of Computer Applications",
    title: "BCA – Artificial Intelligence (Coding Pro)",
    degree: "BCA",
    specialization: "Artificial Intelligence (Coding Pro Collaboration)",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream with minimum 50% marks in aggregate.",
    annualFee: 80000,
    subjects: "AI Algorithms, Generative AI Tools, Full Stack Integration & Coding Pro Sprints.",
    careers: "AI Application Developer, Full Stack AI Associate.",
    internships: "Coding Pro Industry-Mentored AI Internships.",
  },
  {
    id: "crs-03-bca-ds",
    schoolId: "sch-03-bca",
    schoolName: "School of Computer Applications (BCA)",
    department: "Department of Computer Applications",
    title: "BCA – Data Science (Coding Pro)",
    degree: "BCA",
    specialization: "Data Science & AI (Coding Pro Collaboration)",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream with minimum 50% marks in aggregate.",
    annualFee: 80000,
    subjects: "Data Wrangling, SQL, Power BI, Statistical Analysis & Predictive Modelling.",
    careers: "Data Analyst, Business Intelligence Associate, Junior Data Scientist.",
    internships: "Coding Pro Data Analytics Capstone & Internships.",
  },
  {
    id: "crs-03-bca-cyber",
    schoolId: "sch-03-bca",
    schoolName: "School of Computer Applications (BCA)",
    department: "Department of Computer Applications",
    title: "BCA – Cyber Security (Cyberdojo)",
    degree: "BCA",
    specialization: "Cyber Security (Cyberdojo Collaboration)",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream with minimum 50% marks in aggregate.",
    annualFee: 80000,
    subjects: "Network Security, Ethical Hacking, Vulnerability Assessment & Cyber Forensics.",
    careers: "Junior Cyber Security Analyst, SOC Associate, Security Tester.",
    internships: "Cyberdojo Hands-On Security Lab Internships.",
  },
  {
    id: "crs-03-bca-aws",
    schoolId: "sch-03-bca",
    schoolName: "School of Computer Applications (BCA)",
    department: "Department of Computer Applications",
    title: "BCA – Cloud Infrastructure (AWS) (Cyberdojo)",
    degree: "BCA",
    specialization: "Cloud Infrastructure AWS (Cyberdojo Collaboration)",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream with minimum 50% marks in aggregate.",
    annualFee: 80000,
    subjects: "AWS Cloud Architecture, Linux Administration, Virtualization, DevOps & Cloud Security.",
    careers: "Cloud Support Associate, AWS Cloud Administrator, Junior DevOps Engineer.",
    internships: "Cyberdojo Cloud Infrastructure & AWS Deployment Internships.",
  },
  {
    id: "crs-03-bca-pixelpop",
    schoolId: "sch-03-bca",
    schoolName: "School of Computer Applications (BCA)",
    department: "Department of Computer Applications",
    title: "BCA – AI, Content Strategy & Digital Transformation (PixelPOP)",
    degree: "BCA",
    specialization: "AI, Content Strategy & Digital Transformation (PixelPOP Collaboration)",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream with minimum 50% marks in aggregate.",
    annualFee: 80000,
    subjects: "AI Content Systems, Digital Transformation, Web Platforms, MarTech & Analytics.",
    careers: "Digital Transformation Associate, AI Content Technologist, Product Analyst.",
    internships: "PixelPOP Digital & AI Transformation Internships.",
  },
];

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const SANSKRITI_COURSES: CourseRecord[] = COURSE_SPECS.map((spec) => ({
  id: spec.id,
  college_id: "col-03",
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
  internship_opportunities: spec.internships,
  academic_year: "2026–27",
  source_url: FEES_SOURCE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const SANSKRITI_COURSE_FEES: CourseFeeRecord[] = COURSE_SPECS.map(
  (spec) => ({
    id: spec.id.replace("crs-", "fee-"),
    course_id: spec.id,
    tuition_fee: spec.annualFee
      ? inr.format(spec.annualFee)
      : "Contact for Fee Details",
    fee_period: "Per Year",
    annual_fee: spec.annualFee
      ? `${inr.format(spec.annualFee)} / year`
      : "Contact for Fee Details",
    additional_fees_note:
      "Published annual tuition fee only. Hostel, mess, registration, and examination charges are separate.",
    academic_year: "2026–27",
    source_url: FEES_SOURCE,
    verification_status: "Verified",
    last_verified_date: VERIFIED_DATE,
  })
);

export const SANSKRITI_ADMISSION_RECORD: AdmissionRecord = {
  id: "adm-03",
  college_id: "col-03",
  admission_process:
    "1. Submit an enquiry for B.Tech or BCA eligibility screening. 2. Verify Class X/XII marks (minimum 50% aggregate; PCM for B.Tech). 3. Submit CUET / JEE Main scorecard if applicable for merit scholarship. 4. Complete document verification and fee submission for AY 2026–27.",
  important_dates: "AY 2026–27 B.Tech & BCA Admissions Open",
  required_documents:
    "10th & 12th Mark Sheets, Transfer & Migration Certificates, Character Certificate, Aadhaar / ID Proof, Passport-size Photographs, CUET / JEE Main Scorecard (if applicable).",
  application_info:
    "All Sanskriti University B.Tech & BCA enquiries on this platform are handled directly through our integrated admissions desk.",
  announcement_title: "Sanskriti University Mathura — 2026–27 Admissions Open",
  announcement_body:
    "Applications for B.Tech and BCA specialisations (including Nxtwave, Coding Pro, Cyberdojo, and PixelPOP industry tracks) are open for 2026–27.",
  announcement_expires_at: "2027-08-31",
  source_url: FEES_SOURCE,
  verification_status: "Verified",
  last_updated_date: VERIFIED_DATE,
};

export const SANSKRITI_FACILITIES_RECORD: FacilityRecord = {
  id: "fac-03",
  college_id: "col-03",
  campus_infrastructure:
    "40+ acre lush green campus at 28 KM Stone, Mathura–Delhi Highway featuring smart classrooms, central library, auditorium, cafeteria, medical centre, and radio station.",
  hostel_availability:
    "Separate on-campus Boys' and Girls' hostels with furnished rooms, 24x7 security, Wi-Fi, and hygienic mess/dining facilities (charges separate from tuition).",
  transport_availability:
    "University bus fleet connecting Mathura, Agra, Faridabad, Palwal, and NCR corridors.",
  library_labs:
    "Central Library with digital journals plus specialized Computer Science, AI/ML, Cyber Security, Mechanical, EV, ECE, Civil, and Aeronautical laboratories.",
  source_url: OFFICIAL_SITE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
};

export const SANSKRITI_GALLERY_ITEMS: CollegeGalleryItem[] = [
  {
    id: "gal-03-1",
    college_id: "col-03",
    image_url: "/images/sanskriti/infrastructure.avif",
    caption: "Sanskriti University Academic Infrastructure & Campus Blocks",
    category: "Campus Infrastructure",
    source_url: OFFICIAL_SITE,
    source_label: "Sanskriti University Official Website",
    sort_order: 1,
  },
  {
    id: "gal-03-2",
    college_id: "col-03",
    image_url: "/images/sanskriti/academics.avif",
    caption: "Academic Spaces & Interdisciplinary Learning",
    category: "Campus Infrastructure",
    source_url: OFFICIAL_SITE,
    source_label: "Sanskriti University Official Website",
    sort_order: 2,
  },
  {
    id: "gal-03-3",
    college_id: "col-03",
    image_url: "/images/sanskriti/pedagogy.avif",
    caption: "Interactive Pedagogy & Collaborative Student Learning",
    category: "Campus Infrastructure",
    source_url: OFFICIAL_SITE,
    source_label: "Sanskriti University Official Website",
    sort_order: 3,
  },
  {
    id: "gal-03-4",
    college_id: "col-03",
    image_url: "/images/sanskriti/eng-2.jpg",
    caption: "Main University Building & Republic Day Celebration",
    category: "Campus Events & Celebrations",
    source_url: "https://engineering.sanskriti.edu.in/gallery/",
    source_label: "Sanskriti Engineering Gallery",
    sort_order: 4,
  },
  {
    id: "gal-03-5",
    college_id: "col-03",
    image_url: "/images/sanskriti/eng-5.jpg",
    caption: "University Sports Ground & Parade Activities",
    category: "Sports & Student Life",
    source_url: "https://engineering.sanskriti.edu.in/gallery/",
    source_label: "Sanskriti Engineering Gallery",
    sort_order: 5,
  },
  {
    id: "gal-03-6",
    college_id: "col-03",
    image_url: "/images/sanskriti/eng-4.jpg",
    caption: "Campus Placement Drive & Career Seminar",
    category: "Student Life & Placements",
    source_url: "https://engineering.sanskriti.edu.in/gallery/",
    source_label: "Sanskriti Engineering Gallery",
    sort_order: 6,
  },
  {
    id: "gal-03-7",
    college_id: "col-03",
    image_url: "/images/sanskriti/eng-9.jpg",
    caption: "Electric Vehicle & Automotive Technology Showcase",
    category: "Technical Expos & Industry",
    source_url: "https://engineering.sanskriti.edu.in/gallery/",
    source_label: "Sanskriti Engineering Gallery",
    sort_order: 7,
  },
  {
    id: "gal-03-8",
    college_id: "col-03",
    image_url: "/images/sanskriti/eng-10.jpg",
    caption: "Industry Collaboration & MoU Signing",
    category: "Technical Expos & Industry",
    source_url: "https://engineering.sanskriti.edu.in/gallery/",
    source_label: "Sanskriti Engineering Gallery",
    sort_order: 8,
  },
  {
    id: "gal-03-9",
    college_id: "col-03",
    image_url: "/images/sanskriti/top-2.webp",
    caption: "ET Inspiring Leaders Award — Sanskriti University",
    category: "Awards & Recognition",
    source_url: "https://engineering.sanskriti.edu.in/",
    source_label: "Sanskriti Engineering Portal",
    sort_order: 9,
  },
  {
    id: "gal-03-10",
    college_id: "col-03",
    image_url: "/images/sanskriti/top-3.webp",
    caption: "International Academic Delegation Visit",
    category: "Campus Events & Celebrations",
    source_url: "https://engineering.sanskriti.edu.in/",
    source_label: "Sanskriti Engineering Portal",
    sort_order: 10,
  },
];

export const SANSKRITI_VIDEO_ITEMS: CollegeVideoItem[] = [
  {
    id: "vid-03-1",
    college_id: "col-03",
    youtube_id: "158a2jSurcI",
    youtube_url: "https://www.youtube.com/watch?v=158a2jSurcI",
    title: "Sanskriti University Mathura — Official Campus Showcase",
    category: "Complete Campus Tour",
    description:
      "Official video showcase of Sanskriti University's campus, academic blocks, and student ecosystem.",
    source_url: YT_CHANNEL,
    source_label: "Sanskriti University Official YouTube",
    sort_order: 1,
  },
  {
    id: "vid-03-2",
    college_id: "col-03",
    youtube_id: "SUHulpwA5m8",
    youtube_url: "https://www.youtube.com/watch?v=SUHulpwA5m8",
    title: "Campus Infrastructure & Academic Facilities",
    category: "Campus Facilities",
    description:
      "Inside Sanskriti University's smart classrooms, laboratories, and student facilities.",
    source_url: YT_CHANNEL,
    source_label: "Sanskriti University Official YouTube",
    sort_order: 2,
  },
  {
    id: "vid-03-3",
    college_id: "col-03",
    youtube_id: "DkX3ItWiifU",
    youtube_url: "https://www.youtube.com/watch?v=DkX3ItWiifU",
    title: "Student Life & Innovation at Sanskriti University",
    category: "Student Life",
    description:
      "Student experiences, clubs, and collaborative learning on the Mathura–Delhi Highway campus.",
    source_url: YT_CHANNEL,
    source_label: "Sanskriti University Official YouTube",
    sort_order: 3,
  },
  {
    id: "vid-03-4",
    college_id: "col-03",
    youtube_id: "bNKXKsJcVc4",
    youtube_url: "https://www.youtube.com/watch?v=bNKXKsJcVc4",
    title: "Events, Cultural Fests & Campus Celebrations",
    category: "Events and Activities",
    description:
      "Highlights from annual fests, sports, and student activities at Sanskriti University.",
    source_url: YT_CHANNEL,
    source_label: "Sanskriti University Official YouTube",
    sort_order: 4,
  },
];

export const SANSKRITI_COLLEGE_RECORD: CollegeRecord = {
  id: "col-03",
  slug: "sanskriti-university",
  name: "Sanskriti University",
  location: "28 KM Stone, Mathura–Delhi Highway, Mathura, Uttar Pradesh – 281401",
  institution_type: "NAAC Accredited Private University",
  logo_url: "/images/sanskriti/logo.png",
  campus_image_url: "/images/sanskriti/infrastructure.avif",
  short_description:
    "NAAC-accredited private university on the Mathura–Delhi Highway offering industry-integrated B.Tech and BCA programmes in collaboration with Nxtwave, Coding Pro, Cyberdojo, PixelPOP, and MH COCPIT.",
  about_text:
    "Located at 28 KM Stone on the Mathura–Delhi Highway (NH-19), Sanskriti University is a NAAC-accredited private university and AIU member recognized for industry-oriented technical education, innovation, and patent filing (ranked 6th in India for patent applications by the Ministry of Commerce & Industry). Its B.Tech and BCA programmes integrate hands-on labs with industry partners including Nxtwave, Coding Pro, Cyberdojo, PixelPOP, and MH COCPIT.",
  affiliation_accreditation:
    "NAAC Accredited | AIU Member | Institution Innovation Council (Ministry of Education) | ET Young Industry Leaders 2025 Award",
  placement_info:
    "Dedicated Training & Placement Cell organizing technical training, pre-placement talks, and industry recruitment drives for B.Tech and BCA graduates.",
  contact_email: "info@sanskriti.edu.in",
  contact_phone: "1800 120 2880",
  website_url: OFFICIAL_SITE,
  address:
    "28 KM Stone, Mathura–Delhi Highway, Mathura, Uttar Pradesh – 281401, India",
  source_url: OFFICIAL_SITE,
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
  is_featured: true,
  status: "published",
  updated_at: VERIFIED_DATE,
  university_details: {
    established_year: "2016 (Uttar Pradesh Act)",
    founder_management: "Sanskriti University Management & Academic Leadership",
    campus_area: "40+ Acre Lush Green Campus on Mathura–Delhi Highway",
    vision_mission:
      "To foster an industry-led, research-focused, and globally connected learning environment where students develop technical mastery, ethical leadership, and entrepreneurial readiness.",
    milestones: [
      "NAAC Accredited University & Member of Association of Indian Universities (AIU).",
      "ET Young Industry Leaders 2025 Award by The Economic Times.",
      "6th Ranked in India for highest patent applications filed (Ministry of Commerce & Industry).",
      "Industry-integrated B.Tech & BCA tracks with Nxtwave, Coding Pro, Cyberdojo, PixelPOP & MH COCPIT.",
    ],
    schools: SANSKRITI_SCHOOLS,
    scholarships: SANSKRITI_SCHOLARSHIPS,
    hostel_fees_detail:
      "Separate Boys' & Girls' on-campus hostels with furnished rooms, Wi-Fi, 24x7 security, and mess facilities. Contact admissions for current 2026–27 hostel fee slabs.",
    mess_transport_detail:
      "Hygienic campus cafeteria & mess facilities plus university bus connectivity across Mathura, Agra, and NCR routes.",
    placements: {
      year: "2025–26",
      highest_international: "Contact Placement Cell",
      highest_domestic: "Industry-Aligned Technical & IT Placements",
      average_package: "Dedicated Training & Placement Cell",
      recruiters_count: "Leading IT, Engineering & Core Recruiters",
      top_recruiters: ["Nxtwave Partners", "IT Services & Product Firms", "Core Engineering Companies"],
      career_support:
        "Training & Placement Cell provides pre-placement technical bootcamps, mock interviews, and internship coordination—without guaranteeing employment.",
      source_note: "Verified against Sanskriti University official disclosures (sanskriti.edu.in).",
    },
    facilities_detail: [
      {
        title: "Smart Classrooms & Interactive Pedagogy",
        description: "Digital-enabled classrooms designed for active, collaborative technical learning.",
      },
      {
        title: "Computer & Industry Collaboration Labs",
        description: "Dedicated labs for AI/ML, Data Science, Cyberdojo Cyber Security, AWS Cloud, and PixelPOP.",
      },
      {
        title: "Engineering & EV Workshops",
        description: "Specialized Mechanical, Mechatronics, Electric Vehicles, ECE, Civil, and Aeronautical labs.",
      },
      {
        title: "Central Library & Digital Hub",
        description: "Extensive print & e-journal repository supporting B.Tech and BCA research.",
      },
      {
        title: "Boys' & Girls' Hostels & Cafeteria",
        description: "Safe residential hostels, hygienic dining, and student hangout zones.",
      },
      {
        title: "Sports, Auditorium & Medical Centre",
        description: "Outdoor sports grounds, cultural auditorium (Spark Fest), and on-campus medical care.",
      },
    ],
    grievance_antiragging: {
      grm_info: "Dedicated Student Grievance & Anti-Ragging Committee.",
      helpline: "1800 120 2880",
      email: "info@sanskriti.edu.in",
      anti_ragging_chair: "Sanskriti University Anti-Ragging Cell",
    },
    research_collaborations:
      "Institution Innovation Council (IIC) under Ministry of Education, DST-iTBI project initiatives, and industry collaborations with Nxtwave, Coding Pro, Cyberdojo, PixelPOP, and MH COCPIT.",
    faqs: [
      {
        question: "What B.Tech and BCA specialisations are offered at Sanskriti University?",
        answer:
          "Sanskriti University offers B.Tech across CSE, AI & ML, AI & DS, AI & Prompt Engineering, Cyber Security, ECE, Mechanical, Mechatronics, Electric Vehicles, Civil, Electrical, and Aeronautical Engineering, plus BCA across General, AI & ML, AI, Data Science, Cyber Security, AWS Cloud Infrastructure, and AI Content Strategy.",
      },
      {
        question: "What is the eligibility for B.Tech and BCA?",
        answer:
          "For B.Tech: 10+2 with Physics & Mathematics and Chemistry/CS/IT with minimum 50% marks (40% reserved). For BCA: 10+2 in any stream with minimum 50% aggregate marks.",
      },
      {
        question: "Are hostel and mess charges included in the tuition fee?",
        answer:
          "No. Tuition fees (₹1,30,000/year for B.Tech and ₹80,000/year for BCA) are separate from hostel, mess, and transportation charges.",
      },
    ],
    services_matrix: [],
  },
};
