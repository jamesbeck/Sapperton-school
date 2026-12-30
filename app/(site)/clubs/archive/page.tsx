import type { Metadata } from "next";
import Link from "next/link";
import Banner from "@/components/banner";
import Breadcrumbs from "@/components/breadcrumbs";
import { ClubArchive } from "@/components/clubLists";
import { clubSummary } from "@/utils/clubSummary";
import Container from "@/components/container";
import H1 from "@/components/ui/h1";
import payload from "@/payload";

export const revalidate = 2592000;
export const metadata: Metadata = {
  title: "Clubs through the year",
  description: "Discover clubs offered in past terms and at different times of the year at Sapperton School.",
  alternates: { canonical: "/clubs/archive" },
};

export default async function ClubArchivePage() {
  const clubs = await payload.find({
    collection: "clubs", depth: 1, pagination: false, sort: ["order", "name"],
  });
  return (
    <div>
      <Banner url="/defaultBanner.jpg" focalX={50} focalY={40} />
      <Breadcrumbs crumbs={[
        { label: "Our Clubs", url: "/clubs" },
        { label: "Clubs through the year", url: "/clubs/archive" },
      ]} />
      <Container>
        <div className="flex flex-col gap-8">
          <H1>Clubs through the year</H1>
          <p className="mx-auto max-w-3xl text-center">
            Explore clubs we’ve offered in past terms and at different times of the year.
            Some return in the same term each year, while others vary as we introduce new activities.
            These clubs aren’t running at the moment; check our current and upcoming clubs for confirmed dates.
          </p>
          <Link href="/clubs" className="text-center underline underline-offset-4">View current and upcoming clubs</Link>
          <ClubArchive clubs={clubs.docs.map(clubSummary)} />
        </div>
      </Container>
    </div>
  );
}
