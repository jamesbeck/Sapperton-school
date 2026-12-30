"use client";
import Link from "next/link";
import { getClubState, isActiveClub } from "@/utils/clubBlocks";
import type { ClubSummary } from "@/utils/clubSummary";
import { useSchoolDate } from "./schoolClock";
import Container from "./container";
import H2 from "./ui/h2";
import ClubCard from "./clubCard";

type Props = { clubs: ClubSummary[] };

export function ClubList({ clubs }: Props) {
  const now = useSchoolDate();
  const current = clubs.filter(
    (club) => getClubState(club.blocks, now) === "current",
  );
  const upcoming = clubs.filter(
    (club) => getClubState(club.blocks, now) === "upcoming",
  );
  const hasArchive = clubs.some(
    (club) => getClubState(club.blocks, now) === "past",
  );
  return (
    <>
      <H2>Current clubs</H2>
      {current.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {current.map((club) => (
            <ClubCard club={club} key={club.id} />
          ))}
        </div>
      ) : (
        <p className="text-center">
          {upcoming.length > 0
            ? "No clubs are running at the moment. Explore our confirmed upcoming clubs below."
            : "Details of the next clubs will be confirmed soon."}
        </p>
      )}
      {upcoming.length > 0 && (
        <section className="flex flex-col gap-6">
          <H2>Upcoming clubs</H2>
          <p className="text-center">Confirmed activities starting soon.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {upcoming.map((club) => (
              <ClubCard club={club} key={club.id} />
            ))}
          </div>
        </section>
      )}
      {hasArchive && (
        <div className="rounded-xl bg-sapperton-green/5 p-6 text-center">
          <p>
            Our clubs change with the seasons. Discover activities offered in
            past terms and at other times of the year.
          </p>
          <Link
            href="/clubs/archive"
            className="mt-2 inline-block underline underline-offset-4"
          >
            Explore our clubs through the year
          </Link>
        </div>
      )}
    </>
  );
}

export function ClubArchive({ clubs }: Props) {
  const now = useSchoolDate();
  const archived = clubs.filter(
    (club) => getClubState(club.blocks, now) === "past",
  );
  return (
    <>
      {archived.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {archived.map((club) => (
            <ClubCard club={club} key={club.id} />
          ))}
        </div>
      ) : (
        <p className="text-center">
          More clubs will appear here as the year’s activities come to an end.
        </p>
      )}
    </>
  );
}

export function StaffClubs({ clubs }: Props) {
  const now = useSchoolDate();
  const activeClubs = clubs.filter((club) => isActiveClub(club, now));
  return (
    <>
      {activeClubs.length > 0 && (
        <Container>
          <div className="flex flex-col gap-8">
            <H2>Clubs</H2>
            <div className="flex flex-wrap gap-12 justify-center">
              {activeClubs.map((club) => (
                <ClubCard club={club} key={club.id} />
              ))}
            </div>
          </div>
        </Container>
      )}
    </>
  );
}
