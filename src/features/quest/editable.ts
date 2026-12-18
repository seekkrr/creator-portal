/**
 * Quest statuses a creator may edit. Published is included: a creator keeps a
 * live quest up to date, and the change goes live without another review.
 * Must match `_CREATOR_EDITABLE` in the backend's quest_service.py.
 */
export const CREATOR_EDITABLE_STATUSES: readonly string[] = ["Draft", "Changes Requested", "Published"];
