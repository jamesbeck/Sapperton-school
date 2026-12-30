import payload from "@/payload";
import { schoolDay } from "./schoolDay";

export async function futureEvents(classId?: number) {
  const today = schoolDay() + "T00:00:00Z";
  const result = await payload.find({
    collection: "events",
    sort: "date",
    depth: 1,
    pagination: false,
    populate: { classes: { name: true } },
    where: {
      ...(classId === undefined ? {} : { classes: { equals: classId } }),
      or: [
        { date: { greater_than_equal: today } },
        { endDate: { greater_than_equal: today } },
      ],
    },
  });
  return result.docs;
}
