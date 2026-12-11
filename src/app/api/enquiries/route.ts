import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { createEnquiry, readDatabase } from "@/lib/db";
import { sendMyraWhatsAppEnquiry } from "@/lib/whatsappCloud";

interface EnquiryPayload {
  studentName?: unknown;
  parentName?: unknown;
  mobileNumber?: unknown;
  whatsappNumber?: unknown;
  email?: unknown;
  state?: unknown;
  city?: unknown;
  interestedCollegeId?: unknown;
  preferredSchool?: unknown;
  preferredExam?: unknown;
  interestedCourseId?: unknown;
  qualification?: unknown;
  yearOfPassing?: unknown;
  enquiryType?: unknown;
  message?: unknown;
  consentToContact?: unknown;
  enquirySource?: unknown;
  website?: unknown; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max = 300): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: "MYRA-FILTERED",
        message:
          "Thank you for choosing MYRA Educational Services. Your enquiry has been successfully received. Our counselling team will contact you shortly.",
      });
    }

    const studentName = clean(body.studentName, 120);
    const parentName = clean(body.parentName, 120);
    const mobileNumber = clean(body.mobileNumber, 40);
    const whatsappNumber = clean(body.whatsappNumber, 40);
    const email = clean(body.email, 160);
    const state = clean(body.state, 80);
    const city = clean(body.city, 80);
    const interestedCollegeId = clean(body.interestedCollegeId, 80) || null;
    const preferredSchool = clean(body.preferredSchool, 160);
    const preferredExam = clean(body.preferredExam, 120);
    const interestedCourseId = clean(body.interestedCourseId, 80) || null;
    const qualification = clean(body.qualification, 120);
    const yearOfPassing = clean(body.yearOfPassing, 20);
    const enquiryType = clean(body.enquiryType, 80) || "Counselling Request";
    const message = clean(body.message, 3000);
    const consentToContact = body.consentToContact === true;
    const enquirySource = clean(body.enquirySource, 120) || "MYRA Web Platform";

    const fieldErrors: Record<string, string> = {};
    if (studentName.length < 2) {
      fieldErrors.studentName = "Please enter the student's full name.";
    }
    if (mobileNumber.length < 6) {
      fieldErrors.mobileNumber = "Please enter a valid mobile number.";
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (message.length < 5) {
      fieldErrors.message = "Please enter a brief enquiry message.";
    }
    if (!consentToContact) {
      fieldErrors.consentToContact =
        "Please provide consent so MYRA's counselling team can contact you.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const db = await readDatabase();
    const college = interestedCollegeId
      ? db.colleges.find((c) => c.id === interestedCollegeId)
      : undefined;
    const course = interestedCourseId
      ? db.courses.find((c) => c.id === interestedCourseId)
      : undefined;

    const combinedLocation =
      [city, state].filter(Boolean).join(", ") || "Not specified";

    // Database storage MUST happen first before any notification attempt
    const record = await createEnquiry({
      student_name: studentName,
      parent_name: parentName,
      mobile_number: mobileNumber,
      whatsapp_number: whatsappNumber,
      email,
      state,
      city,
      interested_college_id: college?.id ?? null,
      interested_college_name: college?.name ?? "General / Undecided",
      preferred_school:
        preferredSchool || course?.school_name || "General / Undecided",
      preferred_exam: preferredExam || "Not Specified",
      interested_course_id: course?.id ?? null,
      interested_course_name: course?.title ?? "General / Undecided",
      qualification,
      year_of_passing: yearOfPassing,
      enquiry_type: enquiryType,
      location: combinedLocation,
      message,
      consent_to_contact: consentToContact,
      enquiry_source: enquirySource,
    });

    // Optional SMTP forwarding if configured (never blocks or fails saved enquiry)
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const recipient =
      process.env.CONTACT_RECIPIENT_EMAIL?.trim() ||
      process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim();

    if (smtpHost && smtpUser && smtpPass && recipient) {
      try {
        const port = Number(process.env.SMTP_PORT || "587");
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port,
          secure: process.env.SMTP_SECURE === "true" || port === 465,
          auth: { user: smtpUser, pass: smtpPass },
        });
        await transporter.sendMail({
          from: process.env.SMTP_FROM?.trim() || smtpUser,
          to: recipient,
          replyTo: email,
          subject: `[MYRA Student Enquiry ${record.reference_id}] ${record.interested_college_name}`,
          text: [
            `Enquiry ID: ${record.reference_id}`,
            `Submission: ${record.submission_date} ${record.submission_time}`,
            `Student: ${studentName}`,
            `Parent: ${parentName || "Not specified"}`,
            `Mobile: ${mobileNumber}`,
            `WhatsApp: ${whatsappNumber || "Not specified"}`,
            `Email: ${email}`,
            `Location: ${combinedLocation}`,
            `College: ${record.interested_college_name}`,
            `School: ${record.preferred_school || "Not specified"}`,
            `Course: ${record.interested_course_name}`,
            `Qualification: ${qualification || "Not specified"} (${yearOfPassing || "N/A"})`,
            `Enquiry Type: ${enquiryType}`,
            "",
            message,
          ].join("\n"),
        });
      } catch (err) {
        console.error("Optional enquiry email failed (enquiry saved):", err);
      }
    }

    const waResult = await sendMyraWhatsAppEnquiry({
      studentName,
      phone: mobileNumber,
      email,
      college: record.interested_college_name || "General / Undecided",
      course: record.interested_course_name || "General / Undecided",
      message,
    });

    if (!waResult.ok) {
      return NextResponse.json(
        {
          ok: false,
          referenceId: record.reference_id,
          whatsappDelivered: false,
          whatsappConfigured: waResult.configured,
          error:
            waResult.error ||
            "WhatsApp Business Cloud API could not deliver this enquiry.",
        },
        { status: waResult.configured ? 502 : 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      referenceId: record.reference_id,
      whatsappDelivered: true,
      whatsappConfigured: true,
      whatsappMessageId: waResult.messageId,
      message:
        "Thank you for choosing MYRA Educational Services. Your enquiry has been sent directly to our counselling team on WhatsApp.",
    });
  } catch (err) {
    console.error("Enquiry API error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to submit enquiry right now." },
      { status: 500 }
    );
  }
}
