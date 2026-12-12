import { SOURCES } from "../content";
import { AUDIENCES, RELEVANCE, RESOURCE_TYPES, TOPICS } from "./taxonomy";
import { COLLECTIONS } from "./collections";
import type { LibraryResource } from "./types";

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const date = (v: unknown): v is string =>
  typeof v === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  !Number.isNaN(Date.parse(v)) &&
  new Date(v).toISOString().slice(0, 10) === v;
const text = (v: unknown): v is string =>
  typeof v === "string" && v.trim().length > 0;
const strings = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every(text);
export function safeUrl(v: unknown): v is string {
  if (typeof v !== "string") return false;
  try {
    const u = new URL(v);
    return u.protocol === "https:" && !u.username && !u.password;
  } catch {
    return false;
  }
}
export function safeEmbed(v: unknown): v is string {
  if (!safeUrl(v)) return false;
  const u = new URL(v);
  return (
    ((u.hostname === "www.youtube-nocookie.com" &&
      /^\/embed\/[\w-]{11}$/.test(u.pathname)) ||
      (u.hostname === "player.vimeo.com" &&
        /^\/video\/\d+$/.test(u.pathname))) &&
    !u.searchParams.has("autoplay")
  );
}
/** Runtime validation is also the publication boundary; malformed records never render. */
export function resourceErrors(value: unknown): string[] {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return ["Record must be an object"];
  const r = value as Record<string, unknown>,
    errors: string[] = [];
  for (const key of [
    "id",
    "slug",
    "title",
    "publisher",
    "description",
    "whyItMatters",
  ])
    if (!text(r[key])) errors.push(`${key} is required`);
  for (const key of ["id", "slug"])
    if (typeof r[key] !== "string" || !slug.test(r[key]))
      errors.push(`${key} must be a slug`);
  if (!safeUrl(r.sourceUrl)) errors.push("sourceUrl must be HTTPS");
  else if (new URL(r.sourceUrl).hostname === "player.vimeo.com")
    errors.push(
      "sourceUrl must use the publisher page, not a Vimeo embed player",
    );
  if (r.sourceSection !== undefined && !text(r.sourceSection))
    errors.push("sourceSection must be nonempty text when supplied");
  for (const key of ["thumbnailUrl", "transcriptUrl"])
    if (r[key] !== null && !safeUrl(r[key]))
      errors.push(`${key} must be HTTPS or null`);
  if (r.embedUrl !== null && !safeEmbed(r.embedUrl))
    errors.push("embedUrl must be an approved privacy-conscious player URL");
  for (const key of [
    "creator",
    "language",
    "platform",
    "researchConnectionNote",
    "reviewedBy",
  ])
    if (r[key] !== null && !text(r[key]))
      errors.push(`${key} must be text or null`);
  for (const key of [
    "dateAdded",
    "lastVerified",
    "publicationDate",
    "reviewedOn",
  ])
    if (!(key !== "dateAdded" && r[key] === null) && !date(r[key]))
      errors.push(
        `${key} must be an ISO date${key === "dateAdded" ? "" : " or null"}`,
      );
  if (
    r.durationSeconds !== null &&
    !(
      typeof r.durationSeconds === "number" &&
      Number.isInteger(r.durationSeconds) &&
      r.durationSeconds > 0
    )
  )
    errors.push("durationSeconds must be a positive integer or null");
  for (const [key, allowed] of [
    ["relevance", Object.keys(RELEVANCE)],
    ["resourceType", Object.keys(RESOURCE_TYPES)],
    ["editorialStatus", ["pending-review", "approved", "archived"]],
    ["captionStatus", ["verified", "unverified", "unavailable"]],
  ] as const)
    if (!(allowed as readonly string[]).includes(r[key] as string))
      errors.push(`${key} is invalid`);
  for (const key of [
    "captionLanguages",
    "topics",
    "audiences",
    "ageGroups",
    "keyTakeaways",
    "classroomApplications",
    "familyApplications",
    "reflectionQuestions",
    "relatedResearchIds",
    "relatedResourceIds",
    "collectionIds",
  ])
    if (!strings(r[key]))
      errors.push(`${key} must be an array of nonempty strings`);
  for (const [key, allowed] of [
    ["topics", TOPICS.map((t) => t.id)],
    ["audiences", AUDIENCES.map((a) => a.id)],
    ["relatedResearchIds", SOURCES.map((s) => s.id)],
    ["collectionIds", COLLECTIONS.map((c) => c.id)],
  ] as const) {
    if (
      strings(r[key]) &&
      (r[key] as string[]).some((id) => !allowed.includes(id as never))
    )
      errors.push(`${key} has an unknown identifier`);
  }
  if (
    !Array.isArray(r.topics) ||
    !r.topics.length ||
    !Array.isArray(r.audiences) ||
    !r.audiences.length
  )
    errors.push("At least one topic and audience are required");
  if (
    Array.isArray(r.relatedResearchIds) &&
    r.relatedResearchIds.length &&
    !text(r.researchConnectionNote)
  )
    errors.push("Research connections require an editorial explanation");
  if (typeof r.featured !== "boolean") errors.push("featured must be boolean");
  const v = r.verification as LibraryResource["verification"] | undefined;
  if (
    !v ||
    v.method !== "publisher-page" ||
    !safeUrl(v.sourceUrl) ||
    !text(v.note) ||
    typeof v.mediaPlaybackVerified !== "boolean" ||
    !["unverified", "publisher-authorized"].includes(v.embedPermission)
  )
    errors.push("Verification provenance is required");
  if (r.embedUrl && v?.embedPermission !== "publisher-authorized")
    errors.push("Embedding requires verified publisher permission");
  if (v?.mediaUrl !== undefined && !safeUrl(v.mediaUrl))
    errors.push("verification.mediaUrl must be HTTPS when supplied");
  if (
    r.captionStatus === "verified" &&
    (!Array.isArray(r.captionLanguages) || !r.captionLanguages.length)
  )
    errors.push("Verified captions need a language");
  if (
    r.captionStatus !== "verified" &&
    Array.isArray(r.captionLanguages) &&
    r.captionLanguages.length
  )
    errors.push("Unverified captions cannot claim languages");
  if (
    r.editorialStatus === "approved" &&
    (!text(r.reviewedBy) || !date(r.reviewedOn) || !date(r.lastVerified))
  )
    errors.push(
      "Approval requires a human reviewer, review date and source verification date",
    );
  if (
    r.editorialStatus === "approved" &&
    ["video", "webinar"].includes(r.resourceType as string) &&
    !v?.mediaPlaybackVerified
  )
    errors.push("Approved videos require human playback verification");
  return errors;
}
export function validResources(
  value: unknown,
  publishedOnly = true,
): LibraryResource[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.filter((r): r is LibraryResource => {
    if (
      resourceErrors(r).length ||
      seen.has(r.id) ||
      (publishedOnly && r.editorialStatus !== "approved")
    )
      return false;
    seen.add(r.id);
    return true;
  });
}
