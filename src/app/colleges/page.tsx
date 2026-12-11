import type { Metadata } from "next";
import { CollegesDirectory } from "@/components/colleges/CollegesDirectory";
import { getPublishedColleges } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Explore Colleges",
  description:
    "Explore partner universities and colleges on MYRA Educational Services.",
};

export default async function CollegesPage() {
  const colleges = await getPublishedColleges();

  return (
    <section className="bg-ivory-50/70 py-4 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CollegesDirectory colleges={colleges} />
      </div>
    </section>
  );
}
