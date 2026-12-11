export type VerificationStatus =
  | "Awaiting Verification"
  | "Verified"
  | "Needs Review";

export type PublishStatus = "published" | "draft";

export type EnquiryStatus =
  | "NEW"
  | "CONTACTED"
  | "COUNSELLING"
  | "INTERESTED"
  | "APPLICATION ASSISTANCE"
  | "COMPLETED"
  | "NOT INTERESTED"
  | "CANCELLED"
  | "FOLLOW-UP REQUIRED";

export type AdminRole = "super_admin" | "editor";

export interface AcademicSchoolRecord {
  id: string;
  college_id: string;
  name: string;
  short_name: string;
  overview: string;
  departments: string[];
  leadership: string;
  facilities: string[];
  laboratories: string[];
  research_activities: string;
  career_scope: string;
  source_url: string;
}

export interface ScholarshipSlab {
  name: string;
  waiver: string;
  criteria: string;
  retention: string;
}

export interface UniversityPlacementSummary {
  year: string;
  highest_international: string;
  highest_domestic: string;
  average_package: string;
  recruiters_count: string;
  top_recruiters: string[];
  career_support: string;
  source_note: string;
}

export interface UniversityServiceDistinction {
  category: string;
  university_provides: string;
  myra_assists: string;
  requires_confirmation: string;
}

export interface EntranceExamRecord {
  id: string;
  code: string;
  full_name: string;
  courses_covered: string;
  eligibility_criteria: string;
  examination_mode: string;
  exam_pattern_duration: string;
  marking_scheme: string;
  syllabus: string;
  application_process: string;
  important_dates: string;
  selection_counselling_process: string;
  source_url: string;
}

export interface UniversityDetails {
  established_year: string;
  founder_management: string;
  campus_area: string;
  vision_mission: string;
  milestones: string[];
  schools: AcademicSchoolRecord[];
  entrance_exams?: EntranceExamRecord[];
  scholarships?: ScholarshipSlab[];
  hostel_fees_detail: string;
  mess_transport_detail: string;
  refund_policy_note?: string;
  placements: UniversityPlacementSummary;
  facilities_detail: { title: string; description: string }[];
  grievance_antiragging: {
    grm_info: string;
    helpline: string;
    email: string;
    anti_ragging_chair: string;
  };
  research_collaborations: string;
  faqs: { question: string; answer: string }[];
  services_matrix: UniversityServiceDistinction[];
}

export interface CollegeRecord {
  id: string;
  slug: string;
  name: string;
  location: string;
  institution_type: string;
  logo_url: string;
  campus_image_url: string;
  short_description: string;
  about_text: string;
  affiliation_accreditation: string;
  placement_info: string;
  contact_email: string;
  contact_phone: string;
  website_url: string;
  address: string;
  source_url: string;
  verification_status: VerificationStatus;
  last_verified_date: string | null;
  is_featured: boolean;
  status: PublishStatus;
  updated_at: string;
  university_details?: UniversityDetails;
}

export interface CourseRecord {
  id: string;
  college_id: string;
  school_id?: string;
  school_name?: string;
  department?: string;
  title: string;
  degree_level: string;
  specialization: string;
  duration: string;
  eligibility: string;
  required_subjects?: string;
  minimum_marks?: string;
  entrance_exam?: string;
  scholarship_options?: string;
  curriculum_highlights?: string;
  career_opportunities?: string;
  internship_opportunities?: string;
  academic_year?: string;
  source_url: string;
  verification_status: VerificationStatus;
  last_verified_date: string | null;
}

export interface CourseFeeRecord {
  id: string;
  course_id: string;
  tuition_fee: string;
  fee_period: string;
  annual_fee?: string;
  semester_fee?: string;
  total_program_fee?: string;
  registration_fee?: string;
  exam_fee?: string;
  academic_year?: string;
  additional_fees_note: string;
  source_url: string;
  verification_status: VerificationStatus;
  last_verified_date: string | null;
}

export interface AdmissionRecord {
  id: string;
  college_id: string;
  admission_process: string;
  important_dates: string;
  required_documents: string;
  application_info: string;
  announcement_title: string;
  announcement_body: string;
  announcement_expires_at: string | null;
  source_url: string;
  verification_status: VerificationStatus;
  last_updated_date: string;
}

export interface FacilityRecord {
  id: string;
  college_id: string;
  campus_infrastructure: string;
  hostel_availability: string;
  transport_availability: string;
  library_labs: string;
  source_url: string;
  verification_status: VerificationStatus;
  last_verified_date: string | null;
}

export interface CollegeGalleryItem {
  id: string;
  college_id: string;
  image_url: string;
  caption: string;
  category?: string;
  source_url?: string;
  source_label?: string;
  sort_order: number;
}

export interface CollegeVideoItem {
  id: string;
  college_id: string;
  youtube_id: string;
  youtube_url: string;
  title: string;
  category: string;
  description: string;
  source_url?: string;
  source_label?: string;
  sort_order: number;
}

export interface EnquiryHistoryItem {
  timestamp: string;
  action: string;
  by: string;
  note?: string;
}

export interface EnquiryRecord {
  id: string;
  reference_id: string;
  student_name: string;
  parent_name?: string;
  mobile_number: string;
  whatsapp_number?: string;
  email: string;
  state?: string;
  city?: string;
  interested_college_id: string | null;
  interested_college_name: string;
  preferred_school?: string;
  preferred_exam?: string;
  interested_course_id: string | null;
  interested_course_name: string;
  qualification: string;
  year_of_passing?: string;
  enquiry_type?: string;
  location: string;
  message: string;
  consent_to_contact?: boolean;
  submission_date?: string;
  submission_time?: string;
  enquiry_source?: string;
  status: EnquiryStatus;
  assigned_staff?: string;
  follow_up_date?: string;
  internal_notes?: string;
  history?: EnquiryHistoryItem[];
  created_at: string;
}

export interface AdminNotification {
  id: string;
  enquiry_id: string;
  reference_id: string;
  student_name: string;
  mobile_number: string;
  college_name: string;
  course_name: string;
  created_at: string;
  read: boolean;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  full_name: string;
  role: AdminRole;
}

export interface CourseWithFee extends CourseRecord {
  fee: CourseFeeRecord | null;
}

export interface FullCollegeProfile extends CollegeRecord {
  courses: CourseWithFee[];
  admission: AdmissionRecord | null;
  facilities: FacilityRecord | null;
  gallery: CollegeGalleryItem[];
  videos?: CollegeVideoItem[];
}

export interface DatabaseSnapshot {
  colleges: CollegeRecord[];
  courses: CourseRecord[];
  course_fees: CourseFeeRecord[];
  admissions: AdmissionRecord[];
  facilities: FacilityRecord[];
  college_gallery: CollegeGalleryItem[];
  college_videos?: CollegeVideoItem[];
  enquiries: EnquiryRecord[];
  notifications?: AdminNotification[];
  admins: AdminUserRecord[];
}
