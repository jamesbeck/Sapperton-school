import { futureEvents } from "@/utils/futureEvents";
import Hero from "@/components/hero";
import { InlineAssistant } from "@/components/assistantPlacement";
import HeadMessage from "@/components/headMessage";
import BookAVisit from "@/components/bookAVisit";
import OpenDays from "@/components/openDays";
import LatestNews from "@/components/latestNews";
import Container from "@/components/container";
import H2 from "@/components/ui/h2";
import ClassEvents from "@/components/classEvents";
import InstagramPreview from "@/components/instagramPreview";
import VideoSection from "@/components/videoSection";
import payload from "@/payload";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";

export const revalidate = 2592000;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function Home({}) {
  //get headteacher global

  const headteacherWelcome = await payload.findGlobal({
    slug: "headteacher-welcome",
    depth: 2,
  });

  const helenCooperResult = await payload.find({
    collection: "staff",
    where: {
      slug: { equals: "mrs-helen-cooper" },
    },
    depth: 2,
    limit: 1,
  });

  const heroWords = await payload.findGlobal({
    slug: "hero-words",
  });

  // Fetch latest news articles
  const latestNews = await payload.find({
    collection: "newsArticles",
    sort: "-date",
    limit: 3,
    depth: 2,
  });

  // Fetch the whole remaining schedule so later weeks can roll into view.
  const schedule = await futureEvents();
  const openDays = schedule.filter(event => event.type === "open-day");

  return (
    <div>
      {/* AdmissionsPopup is disabled; its component is retained for future announcements. */}
      <Hero words={heroWords} openDays={openDays} scrollTarget="ask-sapperton" />
      <InlineAssistant />
      <HeadMessage
        headteacherWelcome={headteacherWelcome}
        helenCooper={helenCooperResult.docs[0] ?? null}
      />
      <BookAVisit />
      <VideoSection />
      <LatestNews newsArticles={latestNews.docs} />
      <Container colour="green">
        <div className="flex flex-col gap-8 items-center">
          <div className="flex flex-col gap-8">
            <H2 className="text-white">Upcoming Events</H2>
            <ClassEvents events={schedule} week />
            <div className="flex justify-center">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-sapperton-green rounded-lg font-semibold hover:bg-white/90 transition-colors"
              >
                <CalendarDays className="w-5 h-5" />
                View Full Calendar
              </Link>
            </div>
          </div>
        </div>
      </Container>
      <InstagramPreview />
      <OpenDays openDays={openDays} />
    </div>
  );
}
