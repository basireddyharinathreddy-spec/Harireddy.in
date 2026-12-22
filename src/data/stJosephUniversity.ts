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

const TODAY = "2026-12-22";
const SJU_OFFICIAL_URL = "https://sju.ac.in/";
const SJU_ID = "col-07";

export const SJU_SCHOOLS: AcademicSchoolRecord[] = [
  {
    id: "sju-sch-eng",
    college_id: SJU_ID,
    name: "School of Engineering & Technology",
    short_name: "Engineering & Tech",
    overview:
      "Offers undergraduate and postgraduate engineering programmes integrating core engineering fundamentals with emerging technologies including Artificial Intelligence, Data Science, Cyber Security, Robotics, and Medical Engineering.",
    departments: [
      "Computer Science & Engineering (CSE)",
      "Artificial Intelligence & Data Science",
      "Artificial Intelligence & Machine Learning",
      "Cyber Security",
      "Information Technology (IT)",
      "Computer Science & Medical Engineering",
      "Electronics & Communication Engineering (ECE)",
      "Electrical & Electronics Engineering (EEE)",
      "Mechanical Engineering",
      "Agricultural Engineering",
    ],
    leadership: "DMI Foundations Academic Council",
    facilities: [
      "AI & Data Science Computing Labs",
      "Robotics, Drone & 3D Printing Innovation Labs",
      "ECE/EEE Embedded Systems & Power Electronics Labs",
      "Mechanical CAD/CAM & Thermal Engineering Workshops",
    ],
    laboratories: [
      "Artificial Intelligence & Machine Learning Lab",
      "Cyber Security & Networking Lab",
      "Robotics & Drone Technology Lab",
      "CAD/CAM & Additive Manufacturing (3D Printing) Lab",
    ],
    research_activities:
      "Interdisciplinary research in AI, IoT, renewable energy systems, sustainable agriculture engineering, and healthcare technology.",
    career_scope:
      "Software Engineer, AI/ML Engineer, Data Scientist, Cyber Security Analyst, Embedded Systems Engineer, Mechanical Design Engineer, Agricultural Technologist.",
    source_url: SJU_OFFICIAL_URL,
  },
  {
    id: "sju-sch-mgmt",
    college_id: SJU_ID,
    name: "School of Management Studies (JIBA)",
    short_name: "Management (JIBA)",
    overview:
      "Joseph's Institute of Business Administration (JIBA) delivers industry-aligned management education at UG and PG levels, emphasizing ethical leadership, entrepreneurship, and global business readiness.",
    departments: [
      "Finance",
      "Human Resource Management (HRM)",
      "Marketing",
      "Production & Operations Management",
      "Systems & Business Analytics",
    ],
    leadership: "Dean, School of Management Studies",
    facilities: [
      "Management Seminar & Case Study Halls",
      "Business Analytics & Simulation Lab",
      "Entrepreneurship & Incubation Support Cell",
    ],
    laboratories: ["Business Analytics & ERP Computing Lab"],
    research_activities:
      "Applied business research, case-based learning, corporate consultancy projects, and social entrepreneurship.",
    career_scope:
      "Management Consultant, Financial Analyst, HR Business Partner, Marketing Strategist, Operations Manager, Entrepreneur.",
    source_url: SJU_OFFICIAL_URL,
  },
  {
    id: "sju-sch-sci",
    college_id: SJU_ID,
    name: "School of Science & Humanities",
    short_name: "Science & Humanities",
    overview:
      "Provides foundational and applied programmes across Computer Applications, Commerce, Sciences, Biotechnology, Visual Communication, and Social Work.",
    departments: [
      "Computer Science & Applications (BCA / MCA / B.Sc. CS)",
      "Commerce (B.Com / M.Com)",
      "Mathematics, Physics, Chemistry & Statistics",
      "Biotechnology & Life Sciences",
      "Visual Communication & Film/TV Production",
      "Social Work (BSW / MSW) & Humanities",
      "Renewable Energy Technology",
    ],
    leadership: "Dean, School of Science & Humanities",
    facilities: [
      "Biotechnology & Microbiology Laboratories",
      "Physics, Chemistry & Renewable Energy Labs",
      "Media & Visual Communication Studio",
      "Digital Central Library",
    ],
    laboratories: [
      "Biotechnology & Plant Tissue Culture Lab",
      "Computer Applications & Software Development Lab",
      "Visual Communication & Audio-Visual Studio",
    ],
    research_activities:
      "Life sciences, sustainable energy, computational mathematics, and community-engaged social research.",
    career_scope:
      "Software Developer, Research Scientist, Biotechnologist, Financial Accountant, Media Producer, Social Sector Leader.",
    source_url: SJU_OFFICIAL_URL,
  },
  {
    id: "sju-sch-med",
    college_id: SJU_ID,
    name: "School of Medicine & Health Sciences",
    short_name: "Health Sciences",
    overview:
      "Trains competent healthcare and rehabilitation professionals through clinical exposure, modern physiotherapy and nursing laboratories, and allied health programmes.",
    departments: [
      "Physiotherapy (BPT / MPT)",
      "Nursing (B.Sc. Nursing)",
      "Allied Health Sciences (Anaesthesia Technology & Medical Lab)",
    ],
    leadership: "Dean, School of Health Sciences",
    facilities: [
      "Anatomy & Physiology Demonstration Labs",
      "Physiotherapy & Rehabilitation Clinic",
      "Clinical Skill & Simulation Labs",
    ],
    laboratories: [
      "Exercise Therapy & Electrotherapy Lab",
      "Nursing Foundation & Clinical Simulation Lab",
      "Medical Diagnostics & Anaesthesia Technology Lab",
    ],
    research_activities:
      "Clinical rehabilitation, community health outreach, and allied healthcare innovation.",
    career_scope:
      "Physiotherapist, Registered Nurse, Clinical Specialist, Hospital Administrator, Rehabilitation Consultant.",
    source_url: SJU_OFFICIAL_URL,
  },
  {
    id: "sju-sch-law",
    college_id: SJU_ID,
    name: "School of Law",
    short_name: "School of Law",
    overview:
      "Offers integrated and postgraduate legal education combining constitutional foundations, corporate law, moot court advocacy, and legal aid clinics.",
    departments: [
      "Integrated Law (B.A. LL.B. Hons. / B.B.A. LL.B. Hons.)",
      "Postgraduate & 3-Year Law (LL.B. Hons. / LL.M.)",
    ],
    leadership: "Dean, School of Law",
    facilities: [
      "Moot Court Hall",
      "Legal Aid & Mediation Clinic",
      "Law Reference Library & Digital Legal Databases",
    ],
    laboratories: ["Moot Court & Trial Advocacy Hall"],
    research_activities:
      "Constitutional law, corporate governance, human rights, and intellectual property rights.",
    career_scope:
      "Advocate, Corporate Legal Counsel, Judicial Services Aspirant, Legal Analyst, Policy Researcher.",
    source_url: SJU_OFFICIAL_URL,
  },
  {
    id: "sju-sch-agri",
    college_id: SJU_ID,
    name: "School of Agricultural Sciences",
    short_name: "Agricultural Sciences",
    overview:
      "Focuses on sustainable agriculture, crop science, soil health, and modern agri-tech practices to address food security and rural development.",
    departments: ["Agricultural Sciences (B.Sc. Hons. Agriculture)"],
    leadership: "Dean, School of Agricultural Sciences",
    facilities: [
      "Instructional Agricultural Farm & Experimental Plots",
      "Soil Science & Agronomy Laboratories",
      "Agri-Tech & Precision Farming Demonstrations",
    ],
    laboratories: [
      "Soil Science & Agricultural Chemistry Lab",
      "Plant Pathology & Entomology Lab",
    ],
    research_activities:
      "Sustainable farming, precision agriculture, and climate-resilient crop management.",
    career_scope:
      "Agricultural Officer, Agronomist, Agri-Business Manager, Soil Scientist, Farm Consultant.",
    source_url: SJU_OFFICIAL_URL,
  },
];

export const SJU_COLLEGE_RECORD: CollegeRecord = {
  id: SJU_ID,
  slug: "st-joseph-university",
  name: "St. Joseph University (SJU)",
  location: "Chennai, Tamil Nadu",
  institution_type: "State Private University (DMI Foundations)",
  logo_url: "/images/sju/logo.png",
  campus_image_url: "/images/sju/campus-hero.png",
  short_description:
    "Multidisciplinary State Private University in Palanchur, Chennai, established under DMI Foundations offering UG, PG, and Doctoral programmes across Engineering, Management, Science, Health Sciences, Law, and Agriculture.",
  about_text:
    "St. Joseph University (SJU), Chennai is a multidisciplinary State Private University located at Mother Virgin Garden, NH-48, Palanchur, Nazarethpet Post, Chennai. Sponsored by DMI Foundations (founded in 1984 by Rev. Fr. Dr. J.E. Arul Raj), the university is committed to holistic education, ethical leadership, interdisciplinary research, and employable skills across Engineering & Technology, Management, Science & Humanities, Health Sciences, Law, and Agricultural Sciences.",
  affiliation_accreditation:
    "State Private University established under the Tamil Nadu Private Universities Act; Sponsored by DMI Foundations",
  placement_info:
    "Dedicated Placement & Career Development Cell providing aptitude, technical, soft-skills training, internships, and industry recruitment support.",
  contact_email: "info@sju.ac.in",
  contact_phone: "+91 94444 44731",
  website_url: SJU_OFFICIAL_URL,
  address:
    "Mother Virgin Garden, NH-48, Palanchur / Palanjur, Nazarethpet Post, Chennai, Tamil Nadu – 600123, India",
  source_url: SJU_OFFICIAL_URL,
  verification_status: "Verified",
  last_verified_date: TODAY,
  is_featured: true,
  status: "published",
  updated_at: TODAY,
  university_details: {
    established_year: "State Private University (DMI Foundations est. 1984)",
    founder_management:
      "DMI Foundations — Founded by Rev. Fr. Dr. J.E. Arul Raj (Chancellor)",
    campus_area:
      "Mother Virgin Garden, NH-48, Palanchur (near Poonamallee), Chennai",
    vision_mission:
      "Vision: To be a global leader in interdisciplinary education and research, rooted in Indian values and dedicated to innovation, collaboration, and vibrant student culture. Mission: To ensure holistic education, innovative research, advanced healthcare, ethical leadership, and sustainable, employable education involving AI and emerging sciences.",
    milestones: [
      "Sponsored by DMI Foundations (established in 1984 by Rev. Fr. Dr. J.E. Arul Raj).",
      "Established as a State Private University in Tamil Nadu under the Tamil Nadu Private Universities Act.",
      "Multidisciplinary academic ecosystem spanning 6+ specialized schools in Chennai.",
      "Strategic location along the NH-48 Palanchur / Nazarethpet corridor near Poonamallee.",
      "Integration of emerging technologies including AI, Robotics, Drone Tech, 3D Printing, and AR/VR.",
    ],
    schools: SJU_SCHOOLS,
    hostel_fees_detail:
      "Separate on-campus hostel facilities for boys and girls. Contact MYRA Educational Services for the latest hostel and mess fee details.",
    mess_transport_detail:
      "Hygienic campus dining facilities and university bus transport connecting major Chennai corridors. Contact MYRA Educational Services for route and fee details.",
    placements: {
      year: "2025–2026",
      highest_international: "Contact MYRA for verified placement records",
      highest_domestic: "Contact MYRA for verified placement records",
      average_package: "Contact MYRA for verified placement records",
      recruiters_count: "Active Industry & Corporate Network",
      top_recruiters: [
        "IT & Software Services",
        "Core Engineering Enterprises",
        "Healthcare & Hospital Networks",
        "Banking & Financial Services",
        "Agri-Tech & Manufacturing Firms",
      ],
      career_support:
        "Structured placement training, aptitude & coding bootcamps, soft-skills workshops, internship facilitation, and entrepreneurship support.",
      source_note:
        "Verified against St. Joseph University (sju.ac.in) official disclosures. MYRA does not fabricate placement percentages or salary packages.",
    },
    facilities_detail: [
      {
        title: "Academic Buildings & Smart Classrooms",
        description:
          "Modern lecture halls and seminar rooms designed for interactive and technology-enabled learning.",
      },
      {
        title: "Central Digital Library",
        description:
          "Comprehensive collection of textbooks, reference volumes, national/international journals, and digital learning resources.",
      },
      {
        title: "Advanced Laboratories & Computer Centres",
        description:
          "Dedicated engineering, biotechnology, health sciences, and high-speed computing laboratories.",
      },
      {
        title: "Hostel & Dining Facilities",
        description:
          "Safe, separate residential hostels for boys and girls with hygienic dining halls and 24/7 security.",
      },
      {
        title: "Sports, Auditorium & Campus Amenities",
        description:
          "Outdoor sports grounds, indoor recreation, auditoriums for seminars/cultural events, cafeteria, and campus transport.",
      },
    ],
    grievance_antiragging: {
      grm_info:
        "Zero-tolerance anti-ragging policy and dedicated student grievance redressal cell in accordance with UGC norms.",
      helpline: "+91 94444 44731",
      email: "info@sju.ac.in",
      anti_ragging_chair: "SJU Anti-Ragging & Student Welfare Committee",
    },
    research_collaborations:
      "Interdisciplinary research centres, industry-academia partnerships, and innovation labs supporting AI, Robotics, Drone Technology, 3D Printing, and AR/VR.",
    faqs: [
      {
        question: "Where is St. Joseph University (SJU), Chennai located?",
        answer:
          "SJU is located at Mother Virgin Garden, NH-48, Palanchur / Palanjur, Nazarethpet Post, Chennai, Tamil Nadu – 600123, near Poonamallee.",
      },
      {
        question: "Who manages St. Joseph University?",
        answer:
          "St. Joseph University is sponsored and managed by DMI Foundations, founded in 1984 by Rev. Fr. Dr. J.E. Arul Raj.",
      },
      {
        question: "How can I apply or get fee details for SJU Chennai?",
        answer:
          "You can submit an enquiry directly through MYRA Educational Services on this page. Our counsellors will guide you with verified eligibility, fee details, and admission assistance.",
      },
    ],
    services_matrix: [
      {
        category: "Course & Career Counselling",
        university_provides: "UG, PG & Doctoral programmes across 6+ schools",
        myra_assists:
          "Personalized stream selection and career mapping with MYRA counsellors",
        requires_confirmation: "Final eligibility verification per SJU norms",
      },
      {
        category: "Admissions & Documentation",
        university_provides: "Merit & entrance-based admission processing",
        myra_assists:
          "End-to-end application guidance and document checklist support",
        requires_confirmation: "Original certificate verification at SJU",
      },
      {
        category: "Fee & Hostel Guidance",
        university_provides: "Official tuition and hostel fee structure",
        myra_assists:
          "Latest verified fee breakdown and scholarship eligibility check",
        requires_confirmation: "Official fee receipt issued by SJU",
      },
    ],
  },
};

export const SJU_COURSES: CourseRecord[] = [
  // Engineering & Technology
  {
    id: "crs-07-01",
    college_id: SJU_ID,
    school_id: "sju-sch-eng",
    school_name: "School of Engineering & Technology",
    department: "Computer Science & Engineering",
    title: "B.Tech Computer Science & Engineering (CSE)",
    degree_level: "Undergraduate",
    specialization: "Core CSE, AI & Data Science, AI & ML, Cyber Security",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Chemistry, and Mathematics (PCM) from a recognized board.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  {
    id: "crs-07-02",
    college_id: SJU_ID,
    school_id: "sju-sch-eng",
    school_name: "School of Engineering & Technology",
    department: "Information Technology",
    title: "B.Tech Information Technology (IT)",
    degree_level: "Undergraduate",
    specialization: "Information Technology & Cloud Systems",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Chemistry, and Mathematics (PCM) from a recognized board.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  {
    id: "crs-07-03",
    college_id: SJU_ID,
    school_id: "sju-sch-eng",
    school_name: "School of Engineering & Technology",
    department: "Medical Engineering",
    title: "B.Tech Computer Science & Medical Engineering",
    degree_level: "Undergraduate",
    specialization: "Healthcare Computing & Biomedical Systems",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Chemistry, and Mathematics/Biology as per university norms.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  {
    id: "crs-07-04",
    college_id: SJU_ID,
    school_id: "sju-sch-eng",
    school_name: "School of Engineering & Technology",
    department: "Electronics & Electrical",
    title: "B.Tech ECE & EEE",
    degree_level: "Undergraduate",
    specialization: "Electronics & Communication / Electrical & Electronics Engineering",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Chemistry, and Mathematics (PCM) from a recognized board.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  {
    id: "crs-07-05",
    college_id: SJU_ID,
    school_id: "sju-sch-eng",
    school_name: "School of Engineering & Technology",
    department: "Mechanical & Agricultural Engineering",
    title: "B.Tech Mechanical / Agricultural Engineering",
    degree_level: "Undergraduate",
    specialization: "Mechanical Engineering, Agricultural Engineering",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Chemistry, and Mathematics (PCM) from a recognized board.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  {
    id: "crs-07-06",
    college_id: SJU_ID,
    school_id: "sju-sch-eng",
    school_name: "School of Engineering & Technology",
    department: "Postgraduate Engineering",
    title: "M.Tech (Engineering & Emerging Technologies)",
    degree_level: "Postgraduate",
    specialization: "Computer Science & Engineering / Allied Specializations",
    duration: "2 Years",
    eligibility: "B.E. / B.Tech in relevant discipline from a recognized university.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  // Management Studies
  {
    id: "crs-07-07",
    college_id: SJU_ID,
    school_id: "sju-sch-mgmt",
    school_name: "School of Management Studies (JIBA)",
    department: "Business Administration",
    title: "BBA (Bachelor of Business Administration)",
    degree_level: "Undergraduate",
    specialization: "General Management & Business Operations",
    duration: "3 Years",
    eligibility: "10+2 in any stream from a recognized board.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  {
    id: "crs-07-08",
    college_id: SJU_ID,
    school_id: "sju-sch-mgmt",
    school_name: "School of Management Studies (JIBA)",
    department: "Business Administration",
    title: "MBA (Master of Business Administration)",
    degree_level: "Postgraduate",
    specialization: "Finance, HRM, Marketing, Production & Operations, Systems",
    duration: "2 Years",
    eligibility: "Bachelor's degree in any discipline from a recognized university.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  // Science & Humanities
  {
    id: "crs-07-09",
    college_id: SJU_ID,
    school_id: "sju-sch-sci",
    school_name: "School of Science & Humanities",
    department: "Computer Applications",
    title: "BCA / B.Sc. Computer Science & AI",
    degree_level: "Undergraduate",
    specialization: "Computer Applications, Computer Science, AI & Data Science",
    duration: "3 Years",
    eligibility: "10+2 from a recognized board with relevant subjects.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  {
    id: "crs-07-10",
    college_id: SJU_ID,
    school_id: "sju-sch-sci",
    school_name: "School of Science & Humanities",
    department: "Sciences & Biotechnology",
    title: "B.Sc. (Sciences, Biotechnology & Visual Communication)",
    degree_level: "Undergraduate",
    specialization: "Mathematics, Physics, Chemistry, Biotechnology, Visual Communication, Renewable Energy",
    duration: "3 Years",
    eligibility: "10+2 with relevant science/arts subjects from a recognized board.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  {
    id: "crs-07-11",
    college_id: SJU_ID,
    school_id: "sju-sch-sci",
    school_name: "School of Science & Humanities",
    department: "Commerce & Social Work",
    title: "B.Com / B.A. / BSW",
    degree_level: "Undergraduate",
    specialization: "Commerce, Humanities, Bachelor of Social Work",
    duration: "3 Years",
    eligibility: "10+2 in any stream from a recognized board.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  {
    id: "crs-07-12",
    college_id: SJU_ID,
    school_id: "sju-sch-sci",
    school_name: "School of Science & Humanities",
    department: "Postgraduate Sciences & Applications",
    title: "MCA / M.Sc. / M.Com / M.A. / MSW",
    degree_level: "Postgraduate",
    specialization: "Computer Applications, Sciences, Commerce, Social Work",
    duration: "2 Years",
    eligibility: "Relevant Bachelor's degree from a recognized university.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  // Medicine & Health Sciences
  {
    id: "crs-07-13",
    college_id: SJU_ID,
    school_id: "sju-sch-med",
    school_name: "School of Medicine & Health Sciences",
    department: "Physiotherapy & Nursing",
    title: "BPT (Physiotherapy) & B.Sc. Nursing",
    degree_level: "Undergraduate",
    specialization: "Physiotherapy, Nursing, Anaesthesia Technology (Hons.)",
    duration: "4 Years",
    eligibility: "10+2 with Physics, Chemistry, and Biology (PCB) from a recognized board.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  {
    id: "crs-07-14",
    college_id: SJU_ID,
    school_id: "sju-sch-med",
    school_name: "School of Medicine & Health Sciences",
    department: "Postgraduate Physiotherapy",
    title: "MPT (Master of Physiotherapy)",
    degree_level: "Postgraduate",
    specialization: "Orthopedics Manual Therapy & Clinical Specializations",
    duration: "2 Years",
    eligibility: "BPT degree from a recognized university.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  // Law
  {
    id: "crs-07-15",
    college_id: SJU_ID,
    school_id: "sju-sch-law",
    school_name: "School of Law",
    department: "Integrated & Postgraduate Law",
    title: "B.A. LL.B. (Hons.) / B.B.A. LL.B. (Hons.)",
    degree_level: "Undergraduate",
    specialization: "Integrated Law (5 Years) | LL.B. (Hons.) 3 Years | LL.M.",
    duration: "5 Years / 3 Years",
    eligibility: "10+2 from a recognized board (for 5-year integrated) or Bachelor's degree (for 3-year LL.B.).",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
  // Agricultural Sciences
  {
    id: "crs-07-16",
    college_id: SJU_ID,
    school_id: "sju-sch-agri",
    school_name: "School of Agricultural Sciences",
    department: "Agriculture",
    title: "B.Sc. (Hons.) Agriculture",
    degree_level: "Undergraduate",
    specialization: "Agronomy, Soil Science, Crop Protection & Agri-Tech",
    duration: "4 Years",
    eligibility: "10+2 with Science (PCB / PCM / Agriculture) from a recognized board.",
    source_url: SJU_OFFICIAL_URL,
    verification_status: "Verified",
    last_verified_date: TODAY,
  },
];

export const SJU_COURSE_FEES: CourseFeeRecord[] = SJU_COURSES.map((course, idx) => ({
  id: `fee-07-${String(idx + 1).padStart(2, "0")}`,
  course_id: course.id,
  tuition_fee: "Contact MYRA Educational Services for the latest fee details.",
  fee_period: "Per Semester / Annual",
  additional_fees_note:
    "Contact MYRA Educational Services for the latest official tuition, registration, and hostel fee breakdown.",
  source_url: SJU_OFFICIAL_URL,
  verification_status: "Verified",
  last_verified_date: TODAY,
}));

export const SJU_ADMISSION_RECORD: AdmissionRecord = {
  id: "adm-07",
  college_id: SJU_ID,
  admission_process:
    "Merit-based and university-norm evaluation on qualifying examination marks (10+2 for UG, Bachelor's degree for PG), followed by counselling and document verification.",
  important_dates:
    "Admissions open for upcoming academic intake. Contact MYRA Educational Services for current deadlines.",
  required_documents:
    "10th & 12th Mark Sheets, Transfer Certificate (TC), Migration Certificate (if applicable), Community/Category Certificate, Passport-size Photographs, and Government ID Proof.",
  application_info:
    "Apply through MYRA Educational Services for guided counselling, eligibility verification, and seamless admission assistance.",
  announcement_title: "St. Joseph University (SJU), Chennai — Admissions Open",
  announcement_body:
    "Enquire through MYRA Educational Services for UG, PG, and Doctoral admissions across Engineering, Management, Science, Health Sciences, Law, and Agriculture.",
  announcement_expires_at: null,
  source_url: SJU_OFFICIAL_URL,
  verification_status: "Verified",
  last_updated_date: TODAY,
};

export const SJU_FACILITIES_RECORD: FacilityRecord = {
  id: "fac-07",
  college_id: SJU_ID,
  campus_infrastructure:
    "Spacious Mother Virgin Garden campus along NH-48, Palanchur, Chennai with modern academic blocks, smart classrooms, and auditoriums.",
  hostel_availability:
    "Separate, secure on-campus hostels for boys and girls with dining mess facilities.",
  transport_availability:
    "University bus transport connecting major residential corridors across Chennai and Poonamallee.",
  library_labs:
    "Central digital library, AI & Robotics labs, Drone & 3D Printing innovation centres, Biotechnology labs, and Clinical Health Science labs.",
  source_url: SJU_OFFICIAL_URL,
  verification_status: "Verified",
  last_verified_date: TODAY,
};

export const SJU_GALLERY_ITEMS: CollegeGalleryItem[] = [
  {
    id: "gal-07-01",
    college_id: SJU_ID,
    image_url: "/images/sju/campus-hero.png",
    caption: "University Campus & Buildings — St. Joseph University (SJU), Chennai Main Campus",
    sort_order: 1,
  },
  {
    id: "gal-07-02",
    college_id: SJU_ID,
    image_url: "/images/sju/campus-building.png",
    caption: "University Campus & Buildings — Academic & Administrative Block, Palanchur",
    sort_order: 2,
  },
  {
    id: "gal-07-03",
    college_id: SJU_ID,
    image_url: "/images/sju/campus-1.webp",
    caption: "Academic Infrastructure — Modern Campus Architecture & Courtyards",
    sort_order: 3,
  },
  {
    id: "gal-07-04",
    college_id: SJU_ID,
    image_url: "/images/sju/campus-st3.webp",
    caption: "Academic Infrastructure — Teaching & Learning Blocks",
    sort_order: 4,
  },
  {
    id: "gal-07-05",
    college_id: SJU_ID,
    image_url: "/images/sju/campus-st5.webp",
    caption: "Classrooms & Lecture Halls — Interactive Learning Spaces",
    sort_order: 5,
  },
  {
    id: "gal-07-06",
    college_id: SJU_ID,
    image_url: "/images/sju/campus-st7.webp",
    caption: "Library & Research Facilities — Academic Study Environment",
    sort_order: 6,
  },
  {
    id: "gal-07-07",
    college_id: SJU_ID,
    image_url: "/images/sju/campus-002.png",
    caption: "University Campus & Buildings — Mother Virgin Garden Campus View",
    sort_order: 7,
  },
  {
    id: "gal-07-08",
    college_id: SJU_ID,
    image_url: "/images/sju/lab-1.webp",
    caption: "Engineering Laboratories — Hands-On Technical & Practical Training",
    sort_order: 8,
  },
  {
    id: "gal-07-09",
    college_id: SJU_ID,
    image_url: "/images/sju/lab-2.png",
    caption: "Computer Science & Technology Labs — Computing & Software Engineering",
    sort_order: 9,
  },
  {
    id: "gal-07-10",
    college_id: SJU_ID,
    image_url: "/images/sju/lab-3.png",
    caption: "AI, Robotics & Innovation Facilities — Interdisciplinary Innovation Lab",
    sort_order: 10,
  },
  {
    id: "gal-07-11",
    college_id: SJU_ID,
    image_url: "/images/sju/lab-4.png",
    caption: "Engineering Laboratories — Equipment & Research Instrumentation",
    sort_order: 11,
  },
  {
    id: "gal-07-12",
    college_id: SJU_ID,
    image_url: "/images/sju/event-university-day.jpeg",
    caption: "Cultural Events & Celebrations — University Day Celebrations at SJU",
    sort_order: 12,
  },
  {
    id: "gal-07-13",
    college_id: SJU_ID,
    image_url: "/images/sju/event-induction.jpg",
    caption: "Auditorium & Seminar Halls — Student Induction Programme",
    sort_order: 13,
  },
  {
    id: "gal-07-14",
    college_id: SJU_ID,
    image_url: "/images/sju/event-freshers.jpg",
    caption: "Student Activities — Freshers' Day & Campus Welcome",
    sort_order: 14,
  },
  {
    id: "gal-07-15",
    college_id: SJU_ID,
    image_url: "/images/sju/event-teachers-day-1.jpeg",
    caption: "Cultural Events & Celebrations — Teachers' Day Celebration",
    sort_order: 15,
  },
  {
    id: "gal-07-16",
    college_id: SJU_ID,
    image_url: "/images/sju/event-teachers-day-2.jpeg",
    caption: "Student Activities — Faculty & Student Community",
    sort_order: 16,
  },
  {
    id: "gal-07-17",
    college_id: SJU_ID,
    image_url: "/images/sju/event-workshop-canva.jpeg",
    caption: "University Events & Workshops — Skill Development Workshop",
    sort_order: 17,
  },
  {
    id: "gal-07-18",
    college_id: SJU_ID,
    image_url: "/images/sju/event-yoga-day.jpg",
    caption: "Sports & Recreation — International Yoga Day at SJU Campus",
    sort_order: 18,
  },
  {
    id: "gal-07-19",
    college_id: SJU_ID,
    image_url: "/images/sju/green-env-1.jpeg",
    caption: "Campus Environment & Green Spaces — World Environment Day",
    sort_order: 19,
  },
  {
    id: "gal-07-20",
    college_id: SJU_ID,
    image_url: "/images/sju/green-env-2.jpeg",
    caption: "Campus Environment & Green Spaces — Green Campus Initiative",
    sort_order: 20,
  },
  {
    id: "gal-07-21",
    college_id: SJU_ID,
    image_url: "/images/sju/green-env-3.jpeg",
    caption: "Campus Environment & Green Spaces — Eco-Friendly Campus Grounds",
    sort_order: 21,
  },
];

export const SJU_VIDEO_ITEMS: CollegeVideoItem[] = [];
