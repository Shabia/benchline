import type { User } from "@/lib/types";

export const users: User[] = [
  { id: "u-amara", name: "Amara Osei", role: "technician", siteIds: ["cambridge"] },
  { id: "u-priya", name: "Priya Nair", role: "scientist", siteIds: ["cambridge", "basel"] },
  { id: "u-tom", name: "Tom Reilly", role: "lab_manager", siteIds: ["cambridge", "basel", "boston"] },
];

/** No login in this demo. BL-3 adds a "Viewing as" role switcher. */
export const currentUser = users[0];
