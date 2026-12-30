"use client";
import type { ReactNode } from "react";
import type { Club } from "@/payload-types";
import Link from "next/link";
import ClubBlockDetails from "./clubBlockDetails";
import { getBlockState, getClubState } from "@/utils/clubBlocks";
import { useSchoolDate } from "./schoolClock";

type Props = { terms: Club["blocks"] };

export function TeamHeading({ terms, name }: Props & { name: string }) {
  return getClubState(terms, useSchoolDate()) === "past"
    ? "Previous club team"
    : `${name} Team`;
}

export function ClubTerms({
  terms,
  children,
}: Props & { children: ReactNode }) {
  const now = useSchoolDate();
  const archived = getClubState(terms, now) === "past";
  const blocks = [...(terms || [])].sort((a, b) =>
    a.startDate.localeCompare(b.startDate),
  );
  const activeBlocks = blocks.filter(
    (block) => getBlockState(block, now) !== "past",
  );
  const pastBlocks = blocks
    .filter((block) => getBlockState(block, now) === "past")
    .reverse();
  return (
    <>
      {archived && (
        <div className="rounded-xl bg-sapperton-green/5 p-6 text-center">
          <p className="font-semibold">Not currently running</p>
          <p>
            We offer different clubs throughout the year, and some return in the
            same term each year. This club isn’t running at the moment; check
            our current and upcoming clubs for confirmed dates.
          </p>
          <Link
            href="/clubs"
            className="mt-3 inline-block underline underline-offset-4"
          >
            Explore our current clubs
          </Link>
        </div>
      )}
      {children}
      {activeBlocks.map((block) => (
        <ClubBlockDetails key={block.id} block={block} />
      ))}
      {!blocks.length && (
        <p className="text-center">Term details will be confirmed soon.</p>
      )}
      {pastBlocks.length > 0 && (
        <details className="rounded-xl border border-sapperton-green/20 p-6">
          <summary className="cursor-pointer font-semibold">
            Previous term blocks ({pastBlocks.length})
          </summary>
          <div className="mt-6 flex flex-col gap-6">
            {pastBlocks.map((block) => (
              <ClubBlockDetails key={block.id} block={block} />
            ))}
          </div>
        </details>
      )}
    </>
  );
}
