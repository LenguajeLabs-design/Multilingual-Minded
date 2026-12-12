import type { SourceId } from "../types";

export type Relevance =
  "direct-intersection" | "transferable-practice" | "foundational-knowledge";
export type ResourceType = "video" | "webinar" | "guide" | "module" | "article";
export interface LibraryResource {
  id: string;
  slug: string;
  title: string;
  creator: string | null;
  publisher: string;
  sourceUrl: string;
  /** A visible heading to help locate this resource on a shared publisher page. */
  sourceSection?: string;
  embedUrl: string | null;
  thumbnailUrl: string | null;
  resourceType: ResourceType;
  platform: string | null;
  publicationDate: string | null;
  durationSeconds: number | null;
  language: string | null;
  captionLanguages: string[];
  captionStatus: "verified" | "unverified" | "unavailable";
  transcriptUrl: string | null;
  topics: string[];
  audiences: string[];
  ageGroups: string[];
  relevance: Relevance;
  description: string;
  whyItMatters: string;
  keyTakeaways: string[];
  classroomApplications: string[];
  familyApplications: string[];
  reflectionQuestions: string[];
  relatedResearchIds: SourceId[];
  researchConnectionNote: string | null;
  relatedResourceIds: string[];
  collectionIds: string[];
  editorialStatus: "pending-review" | "approved" | "archived";
  reviewedBy: string | null;
  reviewedOn: string | null;
  dateAdded: string;
  lastVerified: string | null;
  verification: {
    method: "publisher-page";
    sourceUrl: string;
    /** Original player URL for verification only; never used as the watch link. */
    mediaUrl?: string;
    note: string;
    mediaPlaybackVerified: boolean;
    embedPermission: "unverified" | "publisher-authorized";
  };
  featured: boolean;
}
export interface LibraryCollection {
  id: string;
  title: string;
  introduction: string;
  audiences: string[];
  goals: string[];
  resourceIds: string[];
}
