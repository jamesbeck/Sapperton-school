import test from "node:test";
import assert from "node:assert/strict";
import { nextSchoolMidnight, schoolDay, upcoming } from "./schoolDay";
import { getClubState } from "./clubBlocks";

test("school days advance at London midnight, including both clock changes", () => {
  for (const [start, end] of [
    ["2026-03-29T00:00Z", "2026-03-29T23:00Z"],
    ["2026-10-24T23:00Z", "2026-10-26T00:00Z"],
    ["2026-12-31T23:59Z", "2027-01-01T00:00Z"],
  ]) {
    assert.equal(nextSchoolMidnight(new Date(start)), Date.parse(end));
    assert.notEqual(schoolDay(new Date(start)), schoolDay(new Date(end)));
  }
});

test("events roll into the next seven school days and remain through the end date", () => {
  const events = [
    { date: "2026-12-27", endDate: "2026-12-30" },
    { date: "2026-12-29" },
    { date: "2026-12-30" },
    { date: "2027-01-05" },
    { date: "2027-01-06" },
  ];
  assert.deepEqual(upcoming(events, "2026-12-30", true), [
    events[0],
    events[2],
    events[3],
  ]);
  assert.deepEqual(upcoming(events, "2026-12-31", true), events.slice(3));
  assert.deepEqual(upcoming(events, "2026-12-30"), [
    events[0],
    ...events.slice(2),
  ]);
});

test("the same cached club moves through upcoming, current and archive in British Summer Time", () => {
  const blocks = [
    {
      label: "Summer",
      bookingMethod: "contact" as const,
      startDate: "2027-06-01",
      endDate: "2027-06-15",
    },
  ];
  for (const [time, state] of [
    ["2027-05-31T22:59Z", "upcoming"],
    ["2027-05-31T23:00Z", "current"],
    ["2027-06-15T22:59Z", "current"],
    ["2027-06-15T23:00Z", "past"],
  ])
    assert.equal(
      getClubState(blocks, new Date(schoolDay(new Date(time)) + "T12:00Z")),
      state,
    );
});
