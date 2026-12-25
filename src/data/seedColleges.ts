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
  GNI_ADMISSION_RECORD,
  GNI_COLLEGE_RECORD,
  GNI_COURSE_FEES,
  GNI_COURSES,
  GNI_FACILITIES_RECORD,
  GNI_GALLERY_ITEMS,
  GNI_VIDEO_ITEMS,
} from "@/data/guruNanakInstitutions";
import {
  GRD_ADMISSION_RECORD,
  GRD_COLLEGE_RECORD,
  GRD_COURSE_FEES,
  GRD_COURSES,
  GRD_FACILITIES_RECORD,
  GRD_GALLERY_ITEMS,
  GRD_VIDEO_ITEMS,
} from "@/data/grdUttarakhandUniversity";
import {
  AKASH_ADMISSION_RECORD,
  AKASH_COLLEGE_RECORD,
  AKASH_COURSE_FEES,
  AKASH_COURSES,
  AKASH_FACILITIES_RECORD,
  AKASH_GALLERY_ITEMS,
  AKASH_VIDEO_ITEMS,
} from "@/data/akashGroupOfInstitutions";
import {
  SAPTHAGIRI_ADMISSION_RECORD,
  SAPTHAGIRI_COLLEGE_RECORD,
  SAPTHAGIRI_COURSE_FEES,
  SAPTHAGIRI_COURSES,
  SAPTHAGIRI_FACILITIES_RECORD,
  SAPTHAGIRI_GALLERY_ITEMS,
  SAPTHAGIRI_VIDEO_ITEMS,
} from "@/data/sapthagiriCollegeOfEngineering";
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
  MARWADI_ADMISSION_RECORD,
  MARWADI_COLLEGE_RECORD,
  MARWADI_COURSE_FEES,
  MARWADI_COURSES,
  MARWADI_FACILITIES_RECORD,
  MARWADI_GALLERY_ITEMS,
  MARWADI_VIDEO_ITEMS,
} from "@/data/marwadiUniversity";
import {
  SJU_ADMISSION_RECORD,
  SJU_COLLEGE_RECORD,
  SJU_COURSE_FEES,
  SJU_COURSES,
  SJU_FACILITIES_RECORD,
  SJU_GALLERY_ITEMS,
  SJU_VIDEO_ITEMS,
} from "@/data/stJosephUniversity";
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
  const colleges = [
    SANDIP_COLLEGE_RECORD,
    JOY_COLLEGE_RECORD,
    SANSKRITI_COLLEGE_RECORD,
    GNI_COLLEGE_RECORD,
    SGU_COLLEGE_RECORD,
    KAVERY_COLLEGE_RECORD,
    SJU_COLLEGE_RECORD,
    MARWADI_COLLEGE_RECORD,
    GRD_COLLEGE_RECORD,
    AKASH_COLLEGE_RECORD,
    SAPTHAGIRI_COLLEGE_RECORD,
  ];

  const courses = [
    ...SANDIP_COURSES,
    ...JOY_COURSES,
    ...SANSKRITI_COURSES,
    ...GNI_COURSES,
    ...SGU_COURSES,
    ...KAVERY_COURSES,
    ...SJU_COURSES,
    ...MARWADI_COURSES,
    ...GRD_COURSES,
    ...AKASH_COURSES,
    ...SAPTHAGIRI_COURSES,
  ];

  const course_fees = [
    ...SANDIP_COURSE_FEES,
    ...JOY_COURSE_FEES,
    ...SANSKRITI_COURSE_FEES,
    ...GNI_COURSE_FEES,
    ...SGU_COURSE_FEES,
    ...KAVERY_COURSE_FEES,
    ...SJU_COURSE_FEES,
    ...MARWADI_COURSE_FEES,
    ...GRD_COURSE_FEES,
    ...AKASH_COURSE_FEES,
    ...SAPTHAGIRI_COURSE_FEES,
  ];

  const admissions = [
    SANDIP_ADMISSION_RECORD,
    JOY_ADMISSION_RECORD,
    SANSKRITI_ADMISSION_RECORD,
    GNI_ADMISSION_RECORD,
    SGU_ADMISSION_RECORD,
    KAVERY_ADMISSION_RECORD,
    SJU_ADMISSION_RECORD,
    MARWADI_ADMISSION_RECORD,
    GRD_ADMISSION_RECORD,
    AKASH_ADMISSION_RECORD,
    SAPTHAGIRI_ADMISSION_RECORD,
  ];

  const facilities = [
    SANDIP_FACILITIES_RECORD,
    JOY_FACILITIES_RECORD,
    SANSKRITI_FACILITIES_RECORD,
    GNI_FACILITIES_RECORD,
    SGU_FACILITIES_RECORD,
    KAVERY_FACILITIES_RECORD,
    SJU_FACILITIES_RECORD,
    MARWADI_FACILITIES_RECORD,
    GRD_FACILITIES_RECORD,
    AKASH_FACILITIES_RECORD,
    SAPTHAGIRI_FACILITIES_RECORD,
  ];

  const college_gallery = [
    ...SANDIP_GALLERY_ITEMS,
    ...JOY_GALLERY_ITEMS,
    ...SANSKRITI_GALLERY_ITEMS,
    ...GNI_GALLERY_ITEMS,
    ...SGU_GALLERY_ITEMS,
    ...KAVERY_GALLERY_ITEMS,
    ...SJU_GALLERY_ITEMS,
    ...MARWADI_GALLERY_ITEMS,
    ...GRD_GALLERY_ITEMS,
    ...AKASH_GALLERY_ITEMS,
    ...SAPTHAGIRI_GALLERY_ITEMS,
  ];
  const college_videos = [
    ...SANDIP_VIDEO_ITEMS,
    ...JOY_VIDEO_ITEMS,
    ...SANSKRITI_VIDEO_ITEMS,
    ...GNI_VIDEO_ITEMS,
    ...SGU_VIDEO_ITEMS,
    ...KAVERY_VIDEO_ITEMS,
    ...SJU_VIDEO_ITEMS,
    ...MARWADI_VIDEO_ITEMS,
    ...GRD_VIDEO_ITEMS,
    ...AKASH_VIDEO_ITEMS,
    ...SAPTHAGIRI_VIDEO_ITEMS,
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
