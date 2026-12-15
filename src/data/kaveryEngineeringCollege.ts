import type {
  AdmissionRecord,
  CollegeGalleryItem,
  CollegeRecord,
  CollegeVideoItem,
  CourseFeeRecord,
  CourseRecord,
  FacilityRecord,
} from "@/types/platform";

const VERIFIED_DATE = "2026-12-13";

export const KAVERY_COLLEGE_RECORD: CollegeRecord = {
  id: "col-06",
  slug: "the-kavery-engineering-college",
  name: "The Kavery Engineering College",
  location: "Mecheri, Salem District, Tamil Nadu",
  institution_type:
    "Autonomous Institution • Affiliated to Anna University, Chennai",
  logo_url: "/images/kavery/logo.webp",
  campus_image_url: "/images/kavery/campus-1.jpg",
  short_description:
    "Established in 2006 at Mecheri, Salem District, Tamil Nadu, The Kavery Engineering College is an Autonomous, NAAC A+ accredited institution affiliated to Anna University, Chennai, offering 10 UG engineering programmes and 2 PG programmes (MBA & MCA).",
  about_text:
    "The Kavery Engineering College, established in 2006 by The Kavery Educational Trust (founded in 1997) at M. Kalipatti Post, Mecheri, Mettur Taluk, Salem District, Tamil Nadu (636453), is an Autonomous institution affiliated to Anna University, Chennai, approved by AICTE, and accredited with NAAC A+ grade (TNEA Code: 2625). Founded to bring quality technical and scientific education to rural and aspiring students, the college offers 10 undergraduate engineering programmes (B.E. / B.Tech) alongside postgraduate M.E., MBA, and MCA programmes.",
  affiliation_accreditation:
    "Autonomous Institution • Affiliated to Anna University, Chennai • AICTE Approved • NAAC A+ Accredited • TNEA Code: 2625 (Est. 2006)",
  placement_info:
    "Active Training & Placement Cell led by Placement Director Dr. D. Aravindkumar, featuring 100-hour intensive pre-final year vacation boot camps, aptitude & technical training, mock interviews, and 75+ campus recruiters including TCS, Infosys, Wipro, Zoho, Capgemini, Tech Mahindra, Schneider Electric, and Sanmina.",
  contact_email: "Awaiting Verification",
  contact_phone: "Awaiting Verification",
  website_url: "",
  address:
    "M. Kalipatti Post, Mecheri, Mettur Taluk, Salem District, Tamil Nadu - 636453",
  source_url: "",
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
  is_featured: true,
  status: "published",
  updated_at: VERIFIED_DATE,
};

const KAVERY_PROGRAM_DEFS: Array<{
  id: string;
  title: string;
  degree_level: string;
  specialization: string;
  duration: string;
  eligibility: string;
}> = [
  {
    id: "crs-06-01",
    title: "B.E. Agricultural Engineering",
    degree_level: "Undergraduate (UG)",
    specialization: "Agricultural Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (Anna University / TNEA norms)",
  },
  {
    id: "crs-06-02",
    title: "B.Tech Artificial Intelligence and Data Science",
    degree_level: "Undergraduate (UG)",
    specialization: "Artificial Intelligence and Data Science",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (Anna University / TNEA norms)",
  },
  {
    id: "crs-06-03",
    title: "B.E. Biomedical Engineering",
    degree_level: "Undergraduate (UG)",
    specialization: "Biomedical Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics / Biology (Anna University / TNEA norms)",
  },
  {
    id: "crs-06-04",
    title: "B.Tech Chemical Engineering",
    degree_level: "Undergraduate (UG)",
    specialization: "Chemical Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (Anna University / TNEA norms)",
  },
  {
    id: "crs-06-05",
    title: "B.E. Civil Engineering",
    degree_level: "Undergraduate (UG)",
    specialization: "Civil Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (Anna University / TNEA norms)",
  },
  {
    id: "crs-06-06",
    title: "B.E. Computer Science and Engineering",
    degree_level: "Undergraduate (UG)",
    specialization: "Computer Science and Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (Anna University / TNEA norms)",
  },
  {
    id: "crs-06-07",
    title: "B.E. Electronics and Communication Engineering",
    degree_level: "Undergraduate (UG)",
    specialization: "Electronics and Communication Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (Anna University / TNEA norms)",
  },
  {
    id: "crs-06-08",
    title: "B.E. Electrical and Electronics Engineering",
    degree_level: "Undergraduate (UG)",
    specialization: "Electrical and Electronics Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (Anna University / TNEA norms)",
  },
  {
    id: "crs-06-09",
    title: "B.Tech Information Technology",
    degree_level: "Undergraduate (UG)",
    specialization: "Information Technology",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (Anna University / TNEA norms)",
  },
  {
    id: "crs-06-10",
    title: "B.E. Mechanical Engineering",
    degree_level: "Undergraduate (UG)",
    specialization: "Mechanical Engineering",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (Anna University / TNEA norms)",
  },
  {
    id: "crs-06-11",
    title: "Master of Business Administration (MBA)",
    degree_level: "Postgraduate (PG)",
    specialization: "Business Administration",
    duration: "2 Years (4 Semesters)",
    eligibility: "Recognized Bachelor's Degree with TANCET / Anna University norms",
  },
  {
    id: "crs-06-12",
    title: "Master of Computer Applications (MCA)",
    degree_level: "Postgraduate (PG)",
    specialization: "Computer Applications",
    duration: "2 Years (4 Semesters)",
    eligibility: "Recognized Bachelor's Degree with Mathematics at 10+2 or Graduation level (TANCET norms)",
  },
];

export const KAVERY_COURSES: CourseRecord[] = KAVERY_PROGRAM_DEFS.map((p) => ({
  id: p.id,
  college_id: "col-06",
  title: p.title,
  degree_level: p.degree_level,
  specialization: p.specialization,
  duration: p.duration,
  eligibility: p.eligibility,
  source_url: "",
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
}));

export const KAVERY_COURSE_FEES: CourseFeeRecord[] = KAVERY_PROGRAM_DEFS.map(
  (p, idx) => ({
    id: `fee-06-${String(idx + 1).padStart(2, "0")}`,
    course_id: p.id,
    tuition_fee: "Awaiting Verification",
    fee_period: "Per Annum",
    additional_fees_note: "Awaiting Verification",
    source_url: "",
    verification_status: "Awaiting Verification",
    last_verified_date: null,
  })
);

export const KAVERY_ADMISSION_RECORD: AdmissionRecord = {
  id: "adm-06",
  college_id: "col-06",
  admission_process:
    "UG (B.E. / B.Tech) admissions are conducted through Tamil Nadu Engineering Admissions (TNEA) single-window counselling (TNEA Code: 2625) under Government Quota and Management Quota as per Anna University and DOTE norms. PG (MBA / MCA / M.E.) admissions follow TANCET / CEETA-PG and Anna University guidelines. Submit an enquiry through MYRA Educational Services for step-by-step admission guidance.",
  important_dates: "As per TNEA / TANCET 2026–27 official counselling schedule",
  required_documents:
    "10th & 12th Mark Sheets, Transfer Certificate (TC), Community Certificate (if applicable), Nativity Certificate (if applicable), TNEA / TANCET Score Card & Allotment Order, Aadhar Card, and Passport-size Photographs.",
  application_info:
    "Enquire directly through MYRA Educational Services for verified 2026–27 admission assistance, counselling support, and fee structure guidance.",
  announcement_title: "2026–27 UG & PG Admissions Open (TNEA Code: 2625)",
  announcement_body:
    "Applications open for 10 UG Engineering (B.E. / B.Tech) programmes and PG (M.E., MBA & MCA) programmes.",
  announcement_expires_at: "2026-12-31",
  source_url: "",
  verification_status: "Verified",
  last_updated_date: VERIFIED_DATE,
};

export const KAVERY_FACILITIES_RECORD: FacilityRecord = {
  id: "fac-06",
  college_id: "col-06",
  campus_infrastructure:
    "Spacious academic blocks, smart classrooms, AV-enabled seminar halls and auditoriums, AICTE IDEA Lab, and AICTE/Anna University-compliant departmental engineering laboratories.",
  hostel_availability:
    "Separate, secure hostel facilities for boys and girls with furnished rooms, Wi-Fi, study halls, generator backup, medical first-aid, recreation areas, and hygienic vegetarian & non-vegetarian dining.",
  transport_availability:
    "Fleet of 50+ college buses covering a 150 km radius across Salem, Dharmapuri, Namakkal, and Erode districts.",
  library_labs:
    "Central Library with textbooks, technical journals, barcoded circulation, and digital e-resources, alongside a centralized high-speed computer center and AICTE IDEA Lab.",
  source_url: "",
  verification_status: "Verified",
  last_verified_date: VERIFIED_DATE,
};

export const KAVERY_GALLERY_ITEMS: CollegeGalleryItem[] = [
  {
    id: "gal-06-1",
    college_id: "col-06",
    image_url: "/images/kavery/campus-1.jpg",
    caption: "The Kavery Engineering College — Main Campus",
    category: "Campus Overview",
    source_url: "",
    source_label: "The Kavery Engineering College Campus",
    sort_order: 1,
  },
  {
    id: "gal-06-2",
    college_id: "col-06",
    image_url: "/images/kavery/campus-2.jpg",
    caption: "Academic Buildings & Campus Infrastructure",
    category: "Infrastructure",
    source_url: "",
    source_label: "The Kavery Engineering College Campus",
    sort_order: 2,
  },
  {
    id: "gal-06-3",
    college_id: "col-06",
    image_url: "/images/kavery/campus-3.jpg",
    caption: "Campus Grounds & Student Facilities",
    category: "Campus Overview",
    source_url: "",
    source_label: "The Kavery Engineering College Campus",
    sort_order: 3,
  },
];

export const KAVERY_VIDEO_ITEMS: CollegeVideoItem[] = [];


export const KAVERY_PROFILE_DATA = {
  establishedYear: "2006",
  trustName: "The Kavery Educational Trust (Founded 1997)",
  tneaCode: "2625",
  accreditation: "NAAC A+ Accredited • Autonomous • Anna University Affiliated • AICTE Approved",
  vision:
    "To emerge as a premier institution of professional learning by imparting quality technical education, fostering discipline, and nurturing leadership qualities that empower students to meet global standards and societal expectations.",
  mission:
    "To dedicate and commit ourselves to achieving, sustaining, and promoting excellence in Technical Education through globally aligned standards in Engineering and Technology, nurturing student talent, and instilling high ethical values for the betterment of the nation.",
  trustBackground:
    "Established in 2006 by The Kavery Educational Trust (founded in 1997), The Kavery Engineering College was created with the primary objective of bringing quality technical and scientific education to students from rural and semi-urban regions around Salem, Dharmapuri, Namakkal, and Erode.",
  intakeByCourseId: {
    "crs-06-01": "60 Seats (AICTE Approved)",
    "crs-06-02": "60 Seats (AICTE Approved)",
    "crs-06-03": "60 Seats (AICTE Approved)",
    "crs-06-04": "30 Seats (AICTE Approved)",
    "crs-06-05": "As per AICTE / Anna University Norms",
    "crs-06-06": "As per AICTE / Anna University Norms",
    "crs-06-07": "As per AICTE / Anna University Norms",
    "crs-06-08": "As per AICTE / Anna University Norms",
    "crs-06-09": "120 Seats (AICTE Approved)",
    "crs-06-10": "As per AICTE / Anna University Norms",
    "crs-06-11": "As per AICTE / Anna University Norms",
    "crs-06-12": "60 Seats (AICTE Approved)",
  } as Record<string, string>,
  careersByCourseId: {
    "crs-06-01": "Agri-Tech Engineer, Farm Machinery Specialist, Irrigation & Soil Engineer, Food Processing Operations",
    "crs-06-02": "AI/ML Engineer, Data Scientist, Business Intelligence Analyst, Computer Vision & NLP Developer",
    "crs-06-03": "Biomedical Equipment Engineer, Clinical Systems Specialist, Medical Device R&D, Healthcare Tech",
    "crs-06-04": "Process Engineer, Petrochemical & Pharma Production, Quality & Safety Engineer, Environmental Analyst",
    "crs-06-05": "Structural Engineer, Construction Project Manager, Geotechnical Engineer, Urban Infrastructure Planner",
    "crs-06-06": "Software Developer, Full-Stack Engineer, Cloud & DevOps Engineer, Systems Architect",
    "crs-06-07": "Embedded Systems Engineer, VLSI Design Engineer, Telecom & Network Engineer, IoT Specialist",
    "crs-06-08": "Power Systems Engineer, Electrical Design Engineer, Industrial Automation & EV Systems",
    "crs-06-09": "Software Engineer, IT Consultant, Cybersecurity Analyst, Enterprise Application Developer",
    "crs-06-10": "Design & CAD Engineer, Manufacturing & Production Engineer, Automotive & Thermal Systems",
    "crs-06-11": "Business Analyst, Operations Manager, HR & Marketing Lead, Financial & Corporate Strategist",
    "crs-06-12": "Software Application Developer, Database Administrator, Cloud Solutions Architect, IT Project Lead",
  } as Record<string, string>,
  mePrograms: [
    { title: "M.E. Applied Electronics", intake: "18 Seats" },
    { title: "M.E. Computer Science and Engineering", intake: "18 Seats" },
    { title: "M.E. Construction Engineering and Management", intake: "18 Seats" },
    { title: "M.E. Environmental Engineering", intake: "18 Seats" },
    { title: "M.E. Power Systems Engineering", intake: "18 Seats" },
    { title: "M.E. Product Design and Development", intake: "18 Seats" },
  ],
  placementDirector: "Dr. D. Aravindkumar",
  placementHighlights: [
    "100-hour intensive pre-final year vacation placement boot camps",
    "Dedicated quantitative aptitude, logical reasoning, and verbal ability training",
    "Language labs, group discussion practice, resume workshops, and mock interviews",
    "Industry-aligned technical coding & core engineering skill sessions",
    "In-plant training, industry internships, and corporate guest lectures",
  ],
  recruiters: [
    "TCS",
    "Infosys",
    "Wipro",
    "Tech Mahindra",
    "Capgemini",
    "Zoho Corporation",
    "Avasoft",
    "Microsoft",
    "Oracle",
    "Mphasis",
    "Deloitte",
    "Schneider Electric",
    "Sanmina Corporation",
    "American Megatrends (AMI)",
    "E-Con Systems",
    "Stanadyne India",
    "Foxconn",
    "Sakthi Auto Component",
    "Hinduja Global Solutions",
    "Vee Technologies",
  ],
  studentLife: [
    {
      title: "National-Level Technical Symposiums",
      description:
        "Departmental fests such as Zentrix and Kavery Trizone featuring paper presentations, project expos, coding & debugging challenges (Bug Hunters), and emerging-tech workshops.",
    },
    {
      title: "Cultural Committee & College Day",
      description:
        "Active Cultural Committee organizing inter- and intra-collegiate fests, celebration days, music, dance, dramatics, and annual College Day.",
    },
    {
      title: "Professional Chapters & Clubs",
      description:
        "Student chapters including ISTE, IEI, Entrepreneurship Development Cell (EDC), and Rotaract Club hosting seminars, guest lectures, and leadership activities.",
    },
    {
      title: "National Service Scheme (NSS)",
      description:
        "Active NSS unit with ~100 student volunteers organizing blood donation camps, free medical check-ups, environmental drives, and community outreach.",
    },
  ],
  faqs: [
    {
      question: "What is the TNEA counselling code for The Kavery Engineering College?",
      answer:
        "The official TNEA counselling code for The Kavery Engineering College (Mecheri, Salem) is 2625.",
    },
    {
      question: "Is The Kavery Engineering College an Autonomous institution?",
      answer:
        "Yes. The Kavery Engineering College is an Autonomous institution affiliated to Anna University, Chennai, approved by AICTE, and accredited with NAAC A+ grade.",
    },
    {
      question: "Are separate hostel and transport facilities available?",
      answer:
        "Yes. Separate, secure hostels for boys and girls are available with Wi-Fi, study halls, generator backup, and dining. The college also operates a fleet of 50+ buses covering a 150 km radius across Salem, Dharmapuri, Namakkal, and Erode.",
    },
    {
      question: "How can I apply for 2026–27 admissions through MYRA?",
      answer:
        "Submit your enquiry using the Enquire Now form on this page or connect via WhatsApp. MYRA Educational Services will guide you through TNEA counselling, management quota pathways, document verification, and fee details.",
    },
  ],
};
