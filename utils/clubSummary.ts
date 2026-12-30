import type { Club } from "@/payload-types";

// The cards do not need populated staff, galleries or related records.
export function clubSummary({ id, name, slug, years, blocks, image }: Club) {
  return {
    id,
    name,
    slug,
    years,
    blocks,
    image:
      typeof image === "object" && image
        ? {
            url: image.url,
            alt: image.alt,
            focalX: image.focalX,
            focalY: image.focalY,
          }
        : null,
  };
}

export type ClubSummary = ReturnType<typeof clubSummary>;
