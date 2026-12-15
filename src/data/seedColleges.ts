import {
  GNI_ADMISSION_RECORD,
  GNI_COLLEGE_RECORD,
  GNI_COURSE_FEES,
  GNI_COURSES,
  GNI_FACILITIES_RECORD,
  GNI_GALLERY_ITEMS,
  GNI_VIDEO_ITEMS,
} from "@/data/guruNanakInstitutions";
import {
  KAVERY_ADMISSION_RECORD,
  KAVERY_COLLEGE_RECORD,
  KAVERY_COURSE_FEES,
  KAVERY_COURSES,
  KAVERY_FACILITIES_RECORD,
  KAVERY_GALLERY_ITEMS,
  KAVERY_VIDEO_ITEMS,
} from "@/data/kaveryEngineeringCollege";
import {
  SGU_ADMISSION_RECORD,
  SGU_COLLEGE_RECORD,
  SGU_COURSE_FEES,
  SGU_COURSES,
  SGU_FACILITIES_RECORD,
  SGU_GALLERY_ITEMS,
  SGU_VIDEO_ITEMS,
} from "@/data/sanjayGhodawatUniversity";
import {
  JOY_ADMISSION_RECORD,
  JOY_COLLEGE_RECORD,
  JOY_COURSE_FEES,
  JOY_COURSES,
  JOY_FACILITIES_RECORD,
  JOY_GALLERY_ITEMS,
  JOY_VIDEO_ITEMS,
} from "@/data/joyUniversity";
import {
  SANDIP_ADMISSION_RECORD,
  SANDIP_COLLEGE_RECORD,
  SANDIP_COURSE_FEES,
  SANDIP_COURSES,
  SANDIP_FACILITIES_RECORD,
  SANDIP_GALLERY_ITEMS,
  SANDIP_VIDEO_ITEMS,
} from "@/data/sandipUniversity";
import {
  SANSKRITI_ADMISSION_RECORD,
  SANSKRITI_COLLEGE_RECORD,
  SANSKRITI_COURSE_FEES,
  SANSKRITI_COURSES,
  SANSKRITI_FACILITIES_RECORD,
  SANSKRITI_GALLERY_ITEMS,
  SANSKRITI_VIDEO_ITEMS,
} from "@/data/sanskritiUniversity";
import type { DatabaseSnapshot } from "@/types/platform";

const CAMPUS_IMAGES = [
  "/images/hero-campus.jpg",
  "/images/about-mentorship.jpg",
  "/images/services-guidance.jpg",
  "/images/student-support.jpg",
] as const;

const TODAY = "2026-12-04";

/**
 * 10 Independent, Editable College Profiles:
 * - College 01: Sandip University, Nashik, Maharashtra (Verified Research Integration)
 * - College 02: JOY University, Vadakangulam, Tamil Nadu (Verified Research Integration)
 * - College 03: Sanskriti University, Mathura, Uttar Pradesh (Verified Research Integration)
 * - College 04: Guru Nanak Institutions, Hyderabad, Telangana (GNIT & GNITC)
 * - College 05: Sanjay Ghodawat University, Kolhapur, Maharashtra (SGU)
 * - Colleges 06..10: Independent editable profile slots awaiting verification
 */
export function createSeedDatabase(): DatabaseSnapshot {
  const placeholderColleges = Array.from({ length: 4 }, (_, i) => {
    const index = i + 6; // 07..10
    const num = String(index + 1).padStart(2, "0");
    const slug = `college-${num}`;
    const id = `col-${num}`;
    const campusImage = CAMPUS_IMAGES[index % CAMPUS_IMAGES.length];

    return {
      id,
      slug,
      name: `College ${num} — [Name Pending Verification]`,
      location: `[Location ${num} — Awaiting Verification]`,
      institution_type: "[Institution Type — Awaiting Verification]",
      logo_url: "",
      campus_image_url: campusImage,
      short_description: `Independent editable profile slot for College ${num}. Official overview, courses, fees, and admissions will be published upon verification.`,
      about_text: `This is the dedicated profile for College ${num} (${slug}). All institutional details, history, academic departments, and official disclosures are managed independently in the MYRA Admin Dashboard and remain marked Awaiting Verification until confirmed against official sources.`,
      affiliation_accreditation: "Awaiting Verification",
      placement_info: "Awaiting Verification",
      contact_email: "Awaiting Verification",
      contact_phone: "Awaiting Verification",
      website_url: "",
      address: "Awaiting Verification",
      source_url: "",
      verification_status: "Awaiting Verification" as const,
      last_verified_date: null,
      is_featured: index < 4,
      status: "published" as const,
      updated_at: TODAY,
    };
  });

  const colleges = [
    SANDIP_COLLEGE_RECORD,
    JOY_COLLEGE_RECORD,
    SANSKRITI_COLLEGE_RECORD,
    GNI_COLLEGE_RECORD,
    SGU_COLLEGE_RECORD,
    KAVERY_COLLEGE_RECORD,
    ...placeholderColleges,
  ];

  const placeholderCourses = placeholderColleges.map((col, i) => {
    const num = String(i + 7).padStart(2, "0");
    return {
      id: `crs-${num}-01`,
      college_id: col.id,
      title: `Program Slot ${num}A — [Course Title Awaiting Verification]`,
      degree_level: "Awaiting Verification",
      specialization: "Awaiting Verification",
      duration: "Awaiting Verification",
      eligibility: "Awaiting Verification",
      source_url: "",
      verification_status: "Awaiting Verification" as const,
      last_verified_date: null,
    };
  });

  const courses = [
    ...SANDIP_COURSES,
    ...JOY_COURSES,
    ...SANSKRITI_COURSES,
    ...GNI_COURSES,
    ...SGU_COURSES,
    ...KAVERY_COURSES,
    ...placeholderCourses,
  ];

  const placeholderFees = placeholderCourses.map((course, i) => {
    const num = String(i + 7).padStart(2, "0");
    return {
      id: `fee-${num}-01`,
      course_id: course.id,
      tuition_fee: "Awaiting Verification",
      fee_period: "Awaiting Verification",
      additional_fees_note: "Awaiting Verification",
      source_url: "",
      verification_status: "Awaiting Verification" as const,
      last_verified_date: null,
    };
  });

  const course_fees = [
    ...SANDIP_COURSE_FEES,
    ...JOY_COURSE_FEES,
    ...SANSKRITI_COURSE_FEES,
    ...GNI_COURSE_FEES,
    ...SGU_COURSE_FEES,
    ...KAVERY_COURSE_FEES,
    ...placeholderFees,
  ];

  const placeholderAdmissions = placeholderColleges.map((col, i) => {
    const num = String(i + 7).padStart(2, "0");
    return {
      id: `adm-${num}`,
      college_id: col.id,
      admission_process: "Awaiting Verification",
      important_dates: "Awaiting Verification",
      required_documents: "Awaiting Verification",
      application_info: "Awaiting Verification",
      announcement_title: `College ${num} Admission Notice — Awaiting Verification`,
      announcement_body:
        "Official admission dates and application instructions will be published here once verified from the institution's official admissions portal.",
      announcement_expires_at: null,
      source_url: "",
      verification_status: "Awaiting Verification" as const,
      last_updated_date: TODAY,
    };
  });

  const admissions = [
    SANDIP_ADMISSION_RECORD,
    JOY_ADMISSION_RECORD,
    SANSKRITI_ADMISSION_RECORD,
    GNI_ADMISSION_RECORD,
    SGU_ADMISSION_RECORD,
    KAVERY_ADMISSION_RECORD,
    ...placeholderAdmissions,
  ];

  const placeholderFacilities = placeholderColleges.map((col, i) => {
    const num = String(i + 7).padStart(2, "0");
    return {
      id: `fac-${num}`,
      college_id: col.id,
      campus_infrastructure: "Awaiting Verification",
      hostel_availability: "Awaiting Verification",
      transport_availability: "Awaiting Verification",
      library_labs: "Awaiting Verification",
      source_url: "",
      verification_status: "Awaiting Verification" as const,
      last_verified_date: null,
    };
  });

  const facilities = [
    SANDIP_FACILITIES_RECORD,
    JOY_FACILITIES_RECORD,
    SANSKRITI_FACILITIES_RECORD,
    GNI_FACILITIES_RECORD,
    SGU_FACILITIES_RECORD,
    KAVERY_FACILITIES_RECORD,
    ...placeholderFacilities,
  ];

  const placeholderGallery = placeholderColleges.flatMap((col, i) => {
    const index = i + 6;
    const num = String(index + 1).padStart(2, "0");
    const primary = CAMPUS_IMAGES[index % CAMPUS_IMAGES.length];
    const secondary = CAMPUS_IMAGES[(index + 1) % CAMPUS_IMAGES.length];
    return [
      {
        id: `gal-${num}-1`,
        college_id: col.id,
        image_url: primary,
        caption: `College ${num} — Campus Visual Placeholder`,
        sort_order: 1,
      },
      {
        id: `gal-${num}-2`,
        college_id: col.id,
        image_url: secondary,
        caption: `College ${num} — Academic Environment Placeholder`,
        sort_order: 2,
      },
    ];
  });

  const college_gallery = [
    ...SANDIP_GALLERY_ITEMS,
    ...JOY_GALLERY_ITEMS,
    ...SANSKRITI_GALLERY_ITEMS,
    ...GNI_GALLERY_ITEMS,
    ...SGU_GALLERY_ITEMS,
    ...KAVERY_GALLERY_ITEMS,
    ...placeholderGallery,
  ];
  const college_videos = [
    ...SANDIP_VIDEO_ITEMS,
    ...JOY_VIDEO_ITEMS,
    ...SANSKRITI_VIDEO_ITEMS,
    ...GNI_VIDEO_ITEMS,
    ...SGU_VIDEO_ITEMS,
    ...KAVERY_VIDEO_ITEMS,
  ];

  const admins = [
    {
      id: "admin-01",
      email: process.env.ADMIN_EMAIL || "admin@myraeducationalservices.local",
      full_name: "MYRA Administrator",
      role: "super_admin" as const,
    },
  ];

  return {
    colleges,
    courses,
    course_fees,
    admissions,
    facilities,
    college_gallery,
    college_videos,
    enquiries: [],
    notifications: [],
    admins,
  };
}
