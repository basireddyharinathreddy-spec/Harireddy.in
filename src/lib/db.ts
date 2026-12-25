import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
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
  MARWADI_ADMISSION_RECORD,
  MARWADI_COLLEGE_RECORD,
  MARWADI_COURSE_FEES,
  MARWADI_COURSES,
  MARWADI_FACILITIES_RECORD,
  MARWADI_GALLERY_ITEMS,
  MARWADI_VIDEO_ITEMS,
} from "@/data/marwadiUniversity";
import {
  SANDIP_ADMISSION_RECORD,
  SANDIP_COLLEGE_RECORD,
  SANDIP_COURSE_FEES,
  SANDIP_COURSES,
  SANDIP_ENTRANCE_EXAMS,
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
  SGU_ADMISSION_RECORD,
  SGU_COLLEGE_RECORD,
  SGU_COURSE_FEES,
  SGU_COURSES,
  SGU_FACILITIES_RECORD,
  SGU_GALLERY_ITEMS,
  SGU_VIDEO_ITEMS,
} from "@/data/sanjayGhodawatUniversity";
import { createSeedDatabase } from "@/data/seedColleges";
import {
  isSupabaseConfigured,
  supabaseDeleteEnquiry,
  supabaseFetchEnquiries,
  supabaseInsertEnquiry,
  supabaseUpdateEnquiryStatus,
} from "@/lib/supabase";
import type {
  AdminNotification,
  AdmissionRecord,
  CollegeRecord,
  CourseFeeRecord,
  CourseRecord,
  CourseWithFee,
  DatabaseSnapshot,
  EnquiryRecord,
  EnquiryStatus,
  EntranceExamRecord,
  FacilityRecord,
  FullCollegeProfile,
} from "@/types/platform";

const IS_SERVERLESS = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
);
const DB_DIR = IS_SERVERLESS
  ? path.join("/tmp", ".myra_data")
  : path.join(process.cwd(), ".data");
const DB_FILE = path.join(DB_DIR, "myra_db.json");

function normalizeStatus(raw: string | undefined): EnquiryStatus {
  const upper = (raw || "NEW").toUpperCase();
  if (upper === "IN_REVIEW") return "COUNSELLING";
  if (upper === "CLOSED") return "COMPLETED";
  const valid: EnquiryStatus[] = [
    "NEW",
    "CONTACTED",
    "COUNSELLING",
    "INTERESTED",
    "APPLICATION ASSISTANCE",
    "COMPLETED",
    "NOT INTERESTED",
    "CANCELLED",
    "FOLLOW-UP REQUIRED",
  ];
  return valid.includes(upper as EnquiryStatus)
    ? (upper as EnquiryStatus)
    : "NEW";
}

export async function readDatabase(): Promise<DatabaseSnapshot> {
  try {
    const raw = await readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<DatabaseSnapshot>;
    if (Array.isArray(parsed.colleges) && parsed.colleges.length > 0) {
      let colleges = parsed.colleges;
      let courses = parsed.courses ?? [];
      let course_fees = parsed.course_fees ?? [];
      let admissions = parsed.admissions ?? [];
      let facilities = parsed.facilities ?? [];
      let college_gallery = parsed.college_gallery ?? [];
      let college_videos = parsed.college_videos ?? [];
      let migrated = false;

      // Auto-upgrade legacy placeholder College 01 to Sandip University, Nashik
      const col01 = colleges.find((c) => c.id === "col-01");
      if (col01 && (col01.slug === "college-01" || !col01.university_details)) {
        colleges = [
          SANDIP_COLLEGE_RECORD,
          ...colleges.filter((c) => c.id !== "col-01"),
        ];
        courses = [
          ...SANDIP_COURSES,
          ...courses.filter((c) => c.college_id !== "col-01"),
        ];
        const sandipCourseIds = new Set(SANDIP_COURSES.map((c) => c.id));
        const oldCol01CourseIds = new Set(
          (parsed.courses ?? [])
            .filter((c) => c.college_id === "col-01")
            .map((c) => c.id)
        );
        course_fees = [
          ...SANDIP_COURSE_FEES,
          ...course_fees.filter(
            (f) =>
              !oldCol01CourseIds.has(f.course_id) &&
              !sandipCourseIds.has(f.course_id)
          ),
        ];
        admissions = [
          SANDIP_ADMISSION_RECORD,
          ...admissions.filter((a) => a.college_id !== "col-01"),
        ];
        facilities = [
          SANDIP_FACILITIES_RECORD,
          ...facilities.filter((f) => f.college_id !== "col-01"),
        ];
        college_gallery = [
          ...SANDIP_GALLERY_ITEMS,
          ...college_gallery.filter((g) => g.college_id !== "col-01"),
        ];
        college_videos = [
          ...SANDIP_VIDEO_ITEMS,
          ...college_videos.filter((v) => v.college_id !== "col-01"),
        ];
        migrated = true;
      } else if (
        col01 &&
        col01.university_details &&
        (!col01.university_details.entrance_exams ||
          col01.university_details.entrance_exams.length === 0)
      ) {
        col01.university_details.entrance_exams = SANDIP_ENTRANCE_EXAMS;
        migrated = true;
      }

      // Auto-upgrade Sandip University (col-01) official media & video gallery
      if (col01) {
        const col01Gallery = college_gallery.filter(
          (g) => g.college_id === "col-01"
        );
        const col01Videos = college_videos.filter(
          (v) => v.college_id === "col-01"
        );
        const hasLegacyGallery =
          col01Gallery.length < 10 ||
          col01Gallery.some((g) => g.image_url.startsWith("/images/"));
        if (hasLegacyGallery) {
          college_gallery = [
            ...SANDIP_GALLERY_ITEMS,
            ...college_gallery.filter((g) => g.college_id !== "col-01"),
          ];
          col01.campus_image_url = SANDIP_COLLEGE_RECORD.campus_image_url;
          migrated = true;
        }
        if (col01Videos.length === 0) {
          college_videos = [
            ...SANDIP_VIDEO_ITEMS,
            ...college_videos.filter((v) => v.college_id !== "col-01"),
          ];
          migrated = true;
        }
      }

      // Auto-upgrade legacy placeholder College 08 to Marwadi University
      const col08 = colleges.find((c) => c.id === "col-08");
      if (
        !col08 ||
        col08.slug === "college-08" ||
        !col08.university_details ||
        col08.campus_image_url !== MARWADI_COLLEGE_RECORD.campus_image_url
      ) {
        colleges = col08
          ? colleges.map((c) => (c.id === "col-08" ? MARWADI_COLLEGE_RECORD : c))
          : [...colleges, MARWADI_COLLEGE_RECORD];
        courses = [
          ...courses.filter((c) => c.college_id !== "col-08"),
          ...MARWADI_COURSES,
        ];
        const marwadiCourseIds = new Set(MARWADI_COURSES.map((c) => c.id));
        const oldCol08CourseIds = new Set(
          (parsed.courses ?? [])
            .filter((c) => c.college_id === "col-08")
            .map((c) => c.id)
        );
        course_fees = [
          ...course_fees.filter(
            (f) =>
              !oldCol08CourseIds.has(f.course_id) &&
              !marwadiCourseIds.has(f.course_id)
          ),
          ...MARWADI_COURSE_FEES,
        ];
        admissions = [
          ...admissions.filter((a) => a.college_id !== "col-08"),
          MARWADI_ADMISSION_RECORD,
        ];
        facilities = [
          ...facilities.filter((f) => f.college_id !== "col-08"),
          MARWADI_FACILITIES_RECORD,
        ];
        college_gallery = [
          ...college_gallery.filter((g) => g.college_id !== "col-08"),
          ...MARWADI_GALLERY_ITEMS,
        ];
        college_videos = [
          ...college_videos.filter((v) => v.college_id !== "col-08"),
          ...MARWADI_VIDEO_ITEMS,
        ];
        migrated = true;
      }

      // Auto-upgrade legacy placeholder College 02 to JOY University
      const col02 = colleges.find((c) => c.id === "col-02");
      if (col02 && (col02.slug === "college-02" || !col02.university_details)) {
        colleges = colleges.map((c) =>
          c.id === "col-02" ? JOY_COLLEGE_RECORD : c
        );
        courses = [
          ...courses.filter((c) => c.college_id !== "col-02"),
          ...JOY_COURSES,
        ];
        const joyCourseIds = new Set(JOY_COURSES.map((c) => c.id));
        const oldCol02CourseIds = new Set(
          (parsed.courses ?? [])
            .filter((c) => c.college_id === "col-02")
            .map((c) => c.id)
        );
        course_fees = [
          ...course_fees.filter(
            (f) =>
              !oldCol02CourseIds.has(f.course_id) &&
              !joyCourseIds.has(f.course_id)
          ),
          ...JOY_COURSE_FEES,
        ];
        admissions = [
          ...admissions.filter((a) => a.college_id !== "col-02"),
          JOY_ADMISSION_RECORD,
        ];
        facilities = [
          ...facilities.filter((f) => f.college_id !== "col-02"),
          JOY_FACILITIES_RECORD,
        ];
        college_gallery = [
          ...college_gallery.filter((g) => g.college_id !== "col-02"),
          ...JOY_GALLERY_ITEMS,
        ];
        college_videos = [
          ...college_videos.filter((v) => v.college_id !== "col-02"),
          ...JOY_VIDEO_ITEMS,
        ];
        migrated = true;
      }

      // Auto-upgrade legacy placeholder College 03 to Sanskriti University
      const col03 = colleges.find((c) => c.id === "col-03");
      if (
        col03 &&
        (col03.slug === "college-03" ||
          !col03.university_details ||
          col03.campus_image_url.startsWith("https://www.sanskriti.edu.in") ||
          col03.campus_image_url === "/images/sanskriti/campus-hero.webp")
      ) {
        colleges = colleges.map((c) =>
          c.id === "col-03" ? SANSKRITI_COLLEGE_RECORD : c
        );
        courses = [
          ...courses.filter((c) => c.college_id !== "col-03"),
          ...SANSKRITI_COURSES,
        ];
        const sanskritiCourseIds = new Set(SANSKRITI_COURSES.map((c) => c.id));
        const oldCol03CourseIds = new Set(
          (parsed.courses ?? [])
            .filter((c) => c.college_id === "col-03")
            .map((c) => c.id)
        );
        course_fees = [
          ...course_fees.filter(
            (f) =>
              !oldCol03CourseIds.has(f.course_id) &&
              !sanskritiCourseIds.has(f.course_id)
          ),
          ...SANSKRITI_COURSE_FEES,
        ];
        admissions = [
          ...admissions.filter((a) => a.college_id !== "col-03"),
          SANSKRITI_ADMISSION_RECORD,
        ];
        facilities = [
          ...facilities.filter((f) => f.college_id !== "col-03"),
          SANSKRITI_FACILITIES_RECORD,
        ];
        college_gallery = [
          ...college_gallery.filter((g) => g.college_id !== "col-03"),
          ...SANSKRITI_GALLERY_ITEMS,
        ];
        college_videos = [
          ...college_videos.filter((v) => v.college_id !== "col-03"),
          ...SANSKRITI_VIDEO_ITEMS,
        ];
        migrated = true;
      }

      // Auto-upgrade/insert Guru Nanak University (col-04), GRD (col-09), Akash (col-10), Sapthagiri (col-11)
      const upsertPartnerUniversity = (
        targetCol: CollegeRecord,
        targetCourses: CourseRecord[],
        targetFees: CourseFeeRecord[],
        targetAdm: AdmissionRecord,
        targetFac: FacilityRecord,
        targetGal: typeof GNI_GALLERY_ITEMS,
        targetVid: typeof GNI_VIDEO_ITEMS
      ) => {
        const existing = colleges.find((c) => c.id === targetCol.id);
        const needsUpdate =
          !existing ||
          existing.slug !== targetCol.slug ||
          existing.name !== targetCol.name ||
          existing.last_verified_date !== targetCol.last_verified_date;
        if (!needsUpdate) return;

        colleges = existing
          ? colleges.map((c) => (c.id === targetCol.id ? targetCol : c))
          : [...colleges, targetCol];
        const newCourseIds = new Set(targetCourses.map((c) => c.id));
        const oldCourseIds = new Set(
          courses.filter((c) => c.college_id === targetCol.id).map((c) => c.id)
        );
        courses = [
          ...courses.filter((c) => c.college_id !== targetCol.id),
          ...targetCourses,
        ];
        course_fees = [
          ...course_fees.filter(
            (f) => !oldCourseIds.has(f.course_id) && !newCourseIds.has(f.course_id)
          ),
          ...targetFees,
        ];
        admissions = [
          ...admissions.filter((a) => a.college_id !== targetCol.id),
          targetAdm,
        ];
        facilities = [
          ...facilities.filter((f) => f.college_id !== targetCol.id),
          targetFac,
        ];
        college_gallery = [
          ...college_gallery.filter((g) => g.college_id !== targetCol.id),
          ...targetGal,
        ];
        college_videos = [
          ...college_videos.filter((v) => v.college_id !== targetCol.id),
          ...targetVid,
        ];
        migrated = true;
      };

      upsertPartnerUniversity(
        GNI_COLLEGE_RECORD,
        GNI_COURSES,
        GNI_COURSE_FEES,
        GNI_ADMISSION_RECORD,
        GNI_FACILITIES_RECORD,
        GNI_GALLERY_ITEMS,
        GNI_VIDEO_ITEMS
      );
      upsertPartnerUniversity(
        GRD_COLLEGE_RECORD,
        GRD_COURSES,
        GRD_COURSE_FEES,
        GRD_ADMISSION_RECORD,
        GRD_FACILITIES_RECORD,
        GRD_GALLERY_ITEMS,
        GRD_VIDEO_ITEMS
      );
      upsertPartnerUniversity(
        AKASH_COLLEGE_RECORD,
        AKASH_COURSES,
        AKASH_COURSE_FEES,
        AKASH_ADMISSION_RECORD,
        AKASH_FACILITIES_RECORD,
        AKASH_GALLERY_ITEMS,
        AKASH_VIDEO_ITEMS
      );
      upsertPartnerUniversity(
        SAPTHAGIRI_COLLEGE_RECORD,
        SAPTHAGIRI_COURSES,
        SAPTHAGIRI_COURSE_FEES,
        SAPTHAGIRI_ADMISSION_RECORD,
        SAPTHAGIRI_FACILITIES_RECORD,
        SAPTHAGIRI_GALLERY_ITEMS,
        SAPTHAGIRI_VIDEO_ITEMS
      );
      if (colleges.some((c) => c.id === "col-06")) {
        const kaveryCourseIds = new Set(
          courses.filter((c) => c.college_id === "col-06").map((c) => c.id)
        );
        colleges = colleges.filter((c) => c.id !== "col-06");
        courses = courses.filter((c) => c.college_id !== "col-06");
        course_fees = course_fees.filter((f) => !kaveryCourseIds.has(f.course_id));
        admissions = admissions.filter((a) => a.college_id !== "col-06");
        facilities = facilities.filter((f) => f.college_id !== "col-06");
        college_gallery = college_gallery.filter((g) => g.college_id !== "col-06");
        college_videos = college_videos.filter((v) => v.college_id !== "col-06");
        migrated = true;
      }
      if (col01 && !col01.logo_url) {
        col01.logo_url = SANDIP_COLLEGE_RECORD.logo_url;
        migrated = true;
      }
      const marwadiCol = colleges.find((c) => c.id === "col-08");
      if (marwadiCol && marwadiCol.logo_url === "/images/myra-logo.png") {
        marwadiCol.logo_url = MARWADI_COLLEGE_RECORD.logo_url;
        migrated = true;
      }

      // Auto-upgrade legacy placeholder College 05 to Sanjay Ghodawat University (SGU)
      const col05 = colleges.find((c) => c.id === "col-05");
      if (col05 && (col05.slug === "college-05" || !col05.university_details)) {
        colleges = colleges.map((c) =>
          c.id === "col-05" ? SGU_COLLEGE_RECORD : c
        );
        courses = [
          ...courses.filter((c) => c.college_id !== "col-05"),
          ...SGU_COURSES,
        ];
        const sguCourseIds = new Set(SGU_COURSES.map((c) => c.id));
        const oldCol05CourseIds = new Set(
          (parsed.courses ?? [])
            .filter((c) => c.college_id === "col-05")
            .map((c) => c.id)
        );
        course_fees = [
          ...course_fees.filter(
            (f) =>
              !oldCol05CourseIds.has(f.course_id) &&
              !sguCourseIds.has(f.course_id)
          ),
          ...SGU_COURSE_FEES,
        ];
        admissions = [
          ...admissions.filter((a) => a.college_id !== "col-05"),
          SGU_ADMISSION_RECORD,
        ];
        facilities = [
          ...facilities.filter((f) => f.college_id !== "col-05"),
          SGU_FACILITIES_RECORD,
        ];
        college_gallery = [
          ...college_gallery.filter((g) => g.college_id !== "col-05"),
          ...SGU_GALLERY_ITEMS,
        ];
        college_videos = [
          ...college_videos.filter((v) => v.college_id !== "col-05"),
          ...SGU_VIDEO_ITEMS,
        ];
        migrated = true;
      }

      const localEnquiries: EnquiryRecord[] = (parsed.enquiries ?? []).map((enq) => ({
        ...enq,
        status: normalizeStatus(enq.status),
        history: enq.history ?? [
          {
            timestamp: enq.created_at,
            action: "Enquiry Submitted",
            by: "Student",
          },
        ],
      }));

      let enquiries = localEnquiries;
      if (isSupabaseConfigured()) {
        const data = await supabaseFetchEnquiries();
        if (Array.isArray(data)) {
          enquiries = data.map((row) => ({
            id: String(row.id),
            reference_id: String(row.reference_id || ""),
            student_name: String(row.student_name || ""),
            mobile_number: String(row.mobile_number || ""),
            email: String(row.email || ""),
            interested_college_id: row.interested_college_id ? String(row.interested_college_id) : null,
            interested_college_name: String(row.interested_college_name || "General / Undecided"),
            interested_course_id: row.interested_course_id ? String(row.interested_course_id) : null,
            interested_course_name: String(row.interested_course_name || "General / Undecided"),
            qualification: String(row.qualification || ""),
            location: String(row.location || ""),
            message: String(row.message || ""),
            status: normalizeStatus(typeof row.status === "string" ? row.status : undefined),
            created_at: String(row.created_at || new Date().toISOString()),
            history: [
              {
                timestamp: String(row.created_at || new Date().toISOString()),
                action: "Enquiry Submitted",
                by: "Student",
              },
            ],
          }));
        }
      }

      const snapshot: DatabaseSnapshot = {
        colleges,
        courses,
        course_fees,
        admissions,
        facilities,
        college_gallery,
        college_videos,
        enquiries,
        notifications: parsed.notifications ?? [],
        admins: parsed.admins ?? createSeedDatabase().admins,
      };

      if (migrated) {
        await writeDatabase(snapshot);
      }
      return snapshot;
    }
  } catch {
    // Seed on first run
  }

  const seeded = createSeedDatabase();
  await writeDatabase(seeded);
  return seeded;
}

export async function writeDatabase(db: DatabaseSnapshot): Promise<void> {
  try {
    await mkdir(DB_DIR, { recursive: true });
    await writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf8");
  } catch (err) {
    console.error("Database write skipped (read-only filesystem):", err);
  }
}

function isAllowedPublicCourse(
  course: Pick<CourseRecord, "title" | "college_id">
): boolean {
  if (["col-04", "col-09", "col-10", "col-11"].includes(course.college_id)) {
    return true;
  }
  const t = course.title.trim().toLowerCase();
  return t.startsWith("b.tech") || t.startsWith("bca") || t.startsWith("b.c.a");
}

function hydrateCollege(
  college: CollegeRecord,
  db: DatabaseSnapshot
): FullCollegeProfile {
  const courses: CourseWithFee[] = db.courses
    .filter((c) => c.college_id === college.id && isAllowedPublicCourse(c))
    .map((course) => ({
      ...course,
      fee: db.course_fees.find((f) => f.course_id === course.id) ?? null,
    }));

  const admission =
    db.admissions.find((a) => a.college_id === college.id) ?? null;
  const facilities =
    db.facilities.find((f) => f.college_id === college.id) ?? null;
  const gallery = db.college_gallery
    .filter((g) => g.college_id === college.id)
    .sort((a, b) => a.sort_order - b.sort_order);
  const videos = (db.college_videos ?? [])
    .filter((v) => v.college_id === college.id)
    .sort((a, b) => a.sort_order - b.sort_order);

  return {
    ...college,
    courses,
    admission,
    facilities,
    gallery,
    videos,
  };
}

function isPublicReadyCollege(c: CollegeRecord): boolean {
  return (
    c.status === "published" &&
    c.verification_status !== "Awaiting Verification" &&
    !c.name.includes("[Name Pending Verification]")
  );
}

export async function getPublishedColleges(): Promise<FullCollegeProfile[]> {
  const db = await readDatabase();
  return db.colleges
    .filter(isPublicReadyCollege)
    .map((c) => hydrateCollege(c, db));
}

export async function getAllCollegesAdmin(): Promise<FullCollegeProfile[]> {
  const db = await readDatabase();
  return db.colleges.map((c) => hydrateCollege(c, db));
}

export async function getPublishedCollegeBySlug(
  slug: string
): Promise<FullCollegeProfile | null> {
  const db = await readDatabase();
  const normalizedSlug =
    slug === "sandip-university"
      ? "sandip-university-nashik"
      : slug === "guru-nanak-institutions"
        ? "guru-nanak-university"
        : slug === "sathagiri-bangalore"
          ? "sapthagiri-college-of-engineering"
          : slug;
  const college = db.colleges.find(
    (c) => c.slug === normalizedSlug && isPublicReadyCollege(c)
  );
  if (!college) return null;
  return hydrateCollege(college, db);
}

export async function createEnquiry(
  input: Omit<
    EnquiryRecord,
    | "id"
    | "reference_id"
    | "status"
    | "created_at"
    | "submission_date"
    | "submission_time"
    | "history"
  >
): Promise<EnquiryRecord> {
  const db = await readDatabase();
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  const submissionDate = now.toISOString().slice(0, 10);
  const submissionTime = now.toTimeString().slice(0, 8);

  const record: EnquiryRecord = {
    ...input,
    id: `enq-${Date.now()}-${rand}`,
    reference_id: `MYRA-${datePart}-${rand}`,
    status: "NEW",
    submission_date: submissionDate,
    submission_time: submissionTime,
    enquiry_source: input.enquiry_source || "MYRA Web Platform",
    history: [
      {
        timestamp: now.toISOString(),
        action: "Status set to NEW (Enquiry Received)",
        by: "System",
        note: `Source: ${input.enquiry_source || "MYRA Web Platform"}`,
      },
    ],
    created_at: now.toISOString(),
  };

  const notification: AdminNotification = {
    id: `notif-${Date.now()}-${rand}`,
    enquiry_id: record.id,
    reference_id: record.reference_id,
    student_name: record.student_name,
    mobile_number: record.mobile_number,
    college_name: record.interested_college_name,
    course_name: record.interested_course_name,
    created_at: record.created_at,
    read: false,
  };

  db.enquiries.unshift(record);
  db.notifications = [notification, ...(db.notifications ?? [])].slice(0, 100);

  if (isSupabaseConfigured()) {
    await supabaseInsertEnquiry({
      id: record.id,
      reference_id: record.reference_id,
      student_name: record.student_name,
      mobile_number: record.mobile_number,
      email: record.email,
      interested_college_name: record.interested_college_name,
      interested_course_name: record.interested_course_name,
      qualification: record.qualification || "",
      location: record.location || "",
      message: record.message,
      status: record.status,
      created_at: record.created_at,
    });
  } else {
    await writeDatabase(db);
  }
  return record;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<EnquiryRecord | null> {
  return updateEnquiryRecord(id, { status }, "MYRA Admin");
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    await supabaseDeleteEnquiry(id);
  }
  const db = await readDatabase();
  const before = db.enquiries.length;
  db.enquiries = db.enquiries.filter((e) => e.id !== id);
  if (db.enquiries.length === before && !isSupabaseConfigured()) {
    return false;
  }
  if (!isSupabaseConfigured()) {
    await writeDatabase(db);
  }
  return true;
}

export async function updateEnquiryRecord(
  id: string,
  updates: {
    status?: EnquiryStatus;
    assigned_staff?: string;
    follow_up_date?: string;
    internal_notes?: string;
    note_entry?: string;
  },
  actorName = "MYRA Admin"
): Promise<EnquiryRecord | null> {
  if (isSupabaseConfigured() && updates.status) {
    await supabaseUpdateEnquiryStatus(id, updates.status);
  }
  const db = await readDatabase();
  const target = db.enquiries.find((e) => e.id === id);
  if (!target) return null;

  const history = [...(target.history ?? [])];
  const nowIso = new Date().toISOString();

  if (updates.status && updates.status !== target.status) {
    history.unshift({
      timestamp: nowIso,
      action: `Status changed: ${target.status} → ${updates.status}`,
      by: actorName,
      note: updates.note_entry,
    });
    target.status = updates.status;
  }

  if (
    typeof updates.assigned_staff === "string" &&
    updates.assigned_staff !== (target.assigned_staff ?? "")
  ) {
    history.unshift({
      timestamp: nowIso,
      action: `Assigned to: ${updates.assigned_staff || "Unassigned"}`,
      by: actorName,
    });
    target.assigned_staff = updates.assigned_staff;
  }

  if (
    typeof updates.follow_up_date === "string" &&
    updates.follow_up_date !== (target.follow_up_date ?? "")
  ) {
    history.unshift({
      timestamp: nowIso,
      action: `Follow-up scheduled: ${updates.follow_up_date || "Cleared"}`,
      by: actorName,
    });
    target.follow_up_date = updates.follow_up_date;
  }

  if (typeof updates.internal_notes === "string") {
    target.internal_notes = updates.internal_notes;
  }

  if (updates.note_entry && !updates.status) {
    history.unshift({
      timestamp: nowIso,
      action: "Internal Note Added",
      by: actorName,
      note: updates.note_entry,
    });
  }

  target.history = history;
  await writeDatabase(db);
  return target;
}

export async function markAllNotificationsRead(): Promise<void> {
  const db = await readDatabase();
  db.notifications = (db.notifications ?? []).map((n) => ({
    ...n,
    read: true,
  }));
  await writeDatabase(db);
}

export async function updateEntranceExams(
  collegeId: string,
  entranceExams: EntranceExamRecord[]
): Promise<FullCollegeProfile | null> {
  const db = await readDatabase();
  const college = db.colleges.find((c) => c.id === collegeId);
  if (!college || !college.university_details) return null;
  college.university_details.entrance_exams = entranceExams;
  college.updated_at = new Date().toISOString().slice(0, 10);
  await writeDatabase(db);
  return hydrateCollege(college, db);
}

export async function upsertCollege(
  collegeData: Partial<CollegeRecord> & { id?: string; slug: string; name: string },
  facilitiesData?: Partial<FacilityRecord>,
  admissionData?: Partial<AdmissionRecord>
): Promise<FullCollegeProfile> {
  const db = await readDatabase();
  const nowDate = new Date().toISOString().slice(0, 10);

  let college = db.colleges.find(
    (c) => c.id === collegeData.id || c.slug === collegeData.slug
  );

  if (college) {
    Object.assign(college, collegeData, { updated_at: nowDate });
  } else {
    const newId = `col-${Date.now()}`;
    college = {
      id: newId,
      slug: collegeData.slug,
      name: collegeData.name,
      location: collegeData.location || "Awaiting Verification",
      institution_type:
        collegeData.institution_type || "Awaiting Verification",
      logo_url: collegeData.logo_url || "",
      campus_image_url:
        collegeData.campus_image_url || "/images/hero-campus.jpg",
      short_description:
        collegeData.short_description ||
        "Official college overview awaiting verification.",
      about_text:
        collegeData.about_text ||
        "Official college profile details awaiting verification.",
      affiliation_accreditation:
        collegeData.affiliation_accreditation || "Awaiting Verification",
      placement_info: collegeData.placement_info || "Awaiting Verification",
      contact_email: collegeData.contact_email || "Awaiting Verification",
      contact_phone: collegeData.contact_phone || "Awaiting Verification",
      website_url: collegeData.website_url || "",
      address: collegeData.address || "Awaiting Verification",
      source_url: collegeData.source_url || "",
      verification_status:
        collegeData.verification_status || "Awaiting Verification",
      last_verified_date: collegeData.last_verified_date ?? null,
      is_featured: Boolean(collegeData.is_featured),
      status: collegeData.status || "published",
      updated_at: nowDate,
    };
    db.colleges.push(college);
  }

  if (facilitiesData) {
    let fac = db.facilities.find((f) => f.college_id === college!.id);
    if (fac) {
      Object.assign(fac, facilitiesData);
    } else {
      fac = {
        id: `fac-${Date.now()}`,
        college_id: college.id,
        campus_infrastructure:
          facilitiesData.campus_infrastructure || "Awaiting Verification",
        hostel_availability:
          facilitiesData.hostel_availability || "Awaiting Verification",
        transport_availability:
          facilitiesData.transport_availability || "Awaiting Verification",
        library_labs: facilitiesData.library_labs || "Awaiting Verification",
        source_url: facilitiesData.source_url || "",
        verification_status:
          facilitiesData.verification_status || "Awaiting Verification",
        last_verified_date: facilitiesData.last_verified_date ?? null,
      };
      db.facilities.push(fac);
    }
  }

  if (admissionData) {
    let adm = db.admissions.find((a) => a.college_id === college!.id);
    if (adm) {
      Object.assign(adm, admissionData, { last_updated_date: nowDate });
    } else {
      adm = {
        id: `adm-${Date.now()}`,
        college_id: college.id,
        admission_process:
          admissionData.admission_process || "Awaiting Verification",
        important_dates:
          admissionData.important_dates || "Awaiting Verification",
        required_documents:
          admissionData.required_documents || "Awaiting Verification",
        application_info:
          admissionData.application_info || "Awaiting Verification",
        announcement_title: admissionData.announcement_title || "",
        announcement_body: admissionData.announcement_body || "",
        announcement_expires_at: admissionData.announcement_expires_at ?? null,
        source_url: admissionData.source_url || "",
        verification_status:
          admissionData.verification_status || "Awaiting Verification",
        last_updated_date: nowDate,
      };
      db.admissions.push(adm);
    }
  }

  await writeDatabase(db);
  return hydrateCollege(college, db);
}

export async function upsertCourseWithFee(
  courseData: Partial<CourseRecord> & { college_id: string; title: string },
  feeData?: Partial<CourseFeeRecord>
): Promise<CourseWithFee> {
  const db = await readDatabase();
  let course = db.courses.find((c) => c.id === courseData.id);

  if (course) {
    Object.assign(course, courseData);
  } else {
    course = {
      id: `crs-${Date.now()}`,
      college_id: courseData.college_id,
      title: courseData.title,
      degree_level: courseData.degree_level || "Awaiting Verification",
      specialization: courseData.specialization || "Awaiting Verification",
      duration: courseData.duration || "Awaiting Verification",
      eligibility: courseData.eligibility || "Awaiting Verification",
      source_url: courseData.source_url || "",
      verification_status:
        courseData.verification_status || "Awaiting Verification",
      last_verified_date: courseData.last_verified_date ?? null,
    };
    db.courses.push(course);
  }

  let fee = db.course_fees.find((f) => f.course_id === course!.id) ?? null;
  if (feeData) {
    if (fee) {
      Object.assign(fee, feeData);
    } else {
      fee = {
        id: `fee-${Date.now()}`,
        course_id: course.id,
        tuition_fee: feeData.tuition_fee || "Awaiting Verification",
        fee_period: feeData.fee_period || "Awaiting Verification",
        additional_fees_note:
          feeData.additional_fees_note || "Awaiting Verification",
        source_url: feeData.source_url || "",
        verification_status:
          feeData.verification_status || "Awaiting Verification",
        last_verified_date: feeData.last_verified_date ?? null,
      };
      db.course_fees.push(fee);
    }
  }

  await writeDatabase(db);
  return { ...course, fee };
}

export async function addGalleryImage(
  collegeId: string,
  imageUrl: string,
  caption: string
) {
  const db = await readDatabase();
  const existing = db.college_gallery.filter((g) => g.college_id === collegeId);
  const item = {
    id: `gal-${Date.now()}`,
    college_id: collegeId,
    image_url: imageUrl,
    caption,
    sort_order: existing.length + 1,
  };
  db.college_gallery.push(item);
  await writeDatabase(db);
  return item;
}
