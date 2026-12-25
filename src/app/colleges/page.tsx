import type { Metadata } from "next";
import { CollegesDirectory } from "@/components/colleges/CollegesDirectory";
import { getPublishedColleges } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Explore Colleges | All Institutions Directory",
  description:
    "Explore all verified partner universities and colleges on MYRA Educational Services.",
};

interface CollegeSearchParams {
  q?: string;
  location?: string;
  course?: string;
}

interface CollegesPageProps {
  searchParams?: Promise<CollegeSearchParams>;
}

export default async function CollegesPage({ searchParams }: CollegesPageProps) {
  const [colleges, params] = await Promise.all([
    getPublishedColleges(),
    searchParams ?? Promise.resolve<CollegeSearchParams>({}),
  ]);

  return (
    <section className="bg-ivory-50/70 py-4 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CollegesDirectory
          colleges={colleges}
          initialQuery={params.q ?? ""}
          initialLocation={params.location ?? "all"}
          initialCourse={params.course ?? "all"}
        />
      </div>
    </section>
  );
}
