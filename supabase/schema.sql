-- ============================================================================
-- MYRA EDUCATIONAL SERVICES — NORMALIZED POSTGRESQL / SUPABASE SCHEMA + RLS
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. ADMINS (Role-Based Access)
CREATE TABLE IF NOT EXISTS public.admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'editor')) DEFAULT 'editor',
  auth_user_id UUID UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. COLLEGES
CREATE TABLE IF NOT EXISTS public.colleges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT 'Awaiting Verification',
  institution_type TEXT NOT NULL DEFAULT 'Awaiting Verification',
  logo_url TEXT NOT NULL DEFAULT '',
  campus_image_url TEXT NOT NULL DEFAULT '/images/hero-campus.jpg',
  short_description TEXT NOT NULL,
  about_text TEXT NOT NULL,
  affiliation_accreditation TEXT NOT NULL DEFAULT 'Awaiting Verification',
  placement_info TEXT NOT NULL DEFAULT 'Awaiting Verification',
  contact_email TEXT NOT NULL DEFAULT 'Awaiting Verification',
  contact_phone TEXT NOT NULL DEFAULT 'Awaiting Verification',
  website_url TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT 'Awaiting Verification',
  source_url TEXT NOT NULL DEFAULT '',
  verification_status TEXT NOT NULL CHECK (verification_status IN ('Awaiting Verification', 'Verified', 'Needs Review')) DEFAULT 'Awaiting Verification',
  last_verified_date DATE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL CHECK (status IN ('published', 'draft')) DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. COURSES
CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  college_id UUID NOT NULL REFERENCES public.colleges(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  degree_level TEXT NOT NULL DEFAULT 'Awaiting Verification',
  specialization TEXT NOT NULL DEFAULT 'Awaiting Verification',
  duration TEXT NOT NULL DEFAULT 'Awaiting Verification',
  eligibility TEXT NOT NULL DEFAULT 'Awaiting Verification',
  source_url TEXT NOT NULL DEFAULT '',
  verification_status TEXT NOT NULL CHECK (verification_status IN ('Awaiting Verification', 'Verified', 'Needs Review')) DEFAULT 'Awaiting Verification',
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. COURSE FEES
CREATE TABLE IF NOT EXISTS public.course_fees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  tuition_fee TEXT NOT NULL DEFAULT 'Awaiting Verification',
  fee_period TEXT NOT NULL DEFAULT 'Per Year',
  additional_fees_note TEXT NOT NULL DEFAULT 'Awaiting Verification',
  source_url TEXT NOT NULL DEFAULT '',
  verification_status TEXT NOT NULL CHECK (verification_status IN ('Awaiting Verification', 'Verified', 'Needs Review')) DEFAULT 'Awaiting Verification',
  last_verified_date DATE
);

-- 5. ADMISSIONS
CREATE TABLE IF NOT EXISTS public.admissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  college_id UUID NOT NULL REFERENCES public.colleges(id) ON DELETE CASCADE,
  admission_process TEXT NOT NULL DEFAULT 'Awaiting Verification',
  important_dates TEXT NOT NULL DEFAULT 'Awaiting Verification',
  required_documents TEXT NOT NULL DEFAULT 'Awaiting Verification',
  application_info TEXT NOT NULL DEFAULT 'Awaiting Verification',
  announcement_title TEXT NOT NULL DEFAULT '',
  announcement_body TEXT NOT NULL DEFAULT '',
  announcement_expires_at DATE,
  source_url TEXT NOT NULL DEFAULT '',
  verification_status TEXT NOT NULL CHECK (verification_status IN ('Awaiting Verification', 'Verified', 'Needs Review')) DEFAULT 'Awaiting Verification',
  last_updated_date DATE NOT NULL DEFAULT CURRENT_DATE
);

-- 6. FACILITIES
CREATE TABLE IF NOT EXISTS public.facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  college_id UUID NOT NULL UNIQUE REFERENCES public.colleges(id) ON DELETE CASCADE,
  campus_infrastructure TEXT NOT NULL DEFAULT 'Awaiting Verification',
  hostel_availability TEXT NOT NULL DEFAULT 'Awaiting Verification',
  transport_availability TEXT NOT NULL DEFAULT 'Awaiting Verification',
  library_labs TEXT NOT NULL DEFAULT 'Awaiting Verification',
  source_url TEXT NOT NULL DEFAULT '',
  verification_status TEXT NOT NULL CHECK (verification_status IN ('Awaiting Verification', 'Verified', 'Needs Review')) DEFAULT 'Awaiting Verification',
  last_verified_date DATE
);

-- 7. COLLEGE GALLERY
CREATE TABLE IF NOT EXISTS public.college_gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  college_id UUID NOT NULL REFERENCES public.colleges(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 8. ENQUIRIES
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_id TEXT UNIQUE NOT NULL,
  student_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  email TEXT NOT NULL,
  interested_college_id UUID REFERENCES public.colleges(id) ON DELETE SET NULL,
  interested_college_name TEXT NOT NULL DEFAULT '',
  interested_course_id UUID REFERENCES public.courses(id) ON DELETE SET NULL,
  interested_course_name TEXT NOT NULL DEFAULT '',
  qualification TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('new', 'in_review', 'contacted', 'closed')) DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_colleges_slug ON public.colleges(slug);
CREATE INDEX IF NOT EXISTS idx_colleges_status ON public.colleges(status);
CREATE INDEX IF NOT EXISTS idx_courses_college_id ON public.courses(college_id);
CREATE INDEX IF NOT EXISTS idx_enquiries_college_id ON public.enquiries(interested_college_id);

-- ROW LEVEL SECURITY
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.colleges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_fees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.college_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Helper function checking admin authorization
CREATE OR REPLACE FUNCTION public.is_myra_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admins WHERE auth_user_id = auth.uid()
  );
$$;

-- Public read access ONLY for published colleges and their related records
CREATE POLICY "Public read published colleges" ON public.colleges
  FOR SELECT USING (status = 'published' OR public.is_myra_admin());

CREATE POLICY "Public read courses of published colleges" ON public.courses
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.colleges c
      WHERE c.id = college_id AND (c.status = 'published' OR public.is_myra_admin())
    )
  );

CREATE POLICY "Public read course fees of published colleges" ON public.course_fees
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.courses cr
      JOIN public.colleges c ON c.id = cr.college_id
      WHERE cr.id = course_id AND (c.status = 'published' OR public.is_myra_admin())
    )
  );

CREATE POLICY "Public read admissions of published colleges" ON public.admissions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.colleges c
      WHERE c.id = college_id AND (c.status = 'published' OR public.is_myra_admin())
    )
  );

CREATE POLICY "Public read facilities of published colleges" ON public.facilities
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.colleges c
      WHERE c.id = college_id AND (c.status = 'published' OR public.is_myra_admin())
    )
  );

CREATE POLICY "Public read gallery of published colleges" ON public.college_gallery
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.colleges c
      WHERE c.id = college_id AND (c.status = 'published' OR public.is_myra_admin())
    )
  );

-- Public can submit student enquiries; only admins can view/update/delete enquiries
CREATE POLICY "Public insert enquiries" ON public.enquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins manage enquiries" ON public.enquiries
  FOR ALL USING (public.is_myra_admin()) WITH CHECK (public.is_myra_admin());

-- Only authorized admins can modify catalog tables
CREATE POLICY "Admins manage colleges" ON public.colleges
  FOR ALL USING (public.is_myra_admin()) WITH CHECK (public.is_myra_admin());

CREATE POLICY "Admins manage courses" ON public.courses
  FOR ALL USING (public.is_myra_admin()) WITH CHECK (public.is_myra_admin());

CREATE POLICY "Admins manage course fees" ON public.course_fees
  FOR ALL USING (public.is_myra_admin()) WITH CHECK (public.is_myra_admin());

CREATE POLICY "Admins manage admissions" ON public.admissions
  FOR ALL USING (public.is_myra_admin()) WITH CHECK (public.is_myra_admin());

CREATE POLICY "Admins manage facilities" ON public.facilities
  FOR ALL USING (public.is_myra_admin()) WITH CHECK (public.is_myra_admin());

CREATE POLICY "Admins manage gallery" ON public.college_gallery
  FOR ALL USING (public.is_myra_admin()) WITH CHECK (public.is_myra_admin());

CREATE POLICY "Super admins manage admins" ON public.admins
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.admins a
      WHERE a.auth_user_id = auth.uid() AND a.role = 'super_admin'
    )
  );
