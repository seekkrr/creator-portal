import { describe, expect, it } from "vitest";
import { confirmedByInstagram, confirmedByYouTube } from "./utils";

describe("YouTube numbers", () => {
    it("says confirmed by YouTube only for a connected-channel check", () => {
        expect(confirmedByYouTube({ ok: true, reason: "connected_account", platform: "youtube" })).toBe(true);
        expect(confirmedByYouTube({ ok: true, reason: "connected_account", platform: "YouTube" })).toBe(true);
        expect(confirmedByYouTube({ ok: true, reason: "connected_account" }, { views: 10 })).toBe(true);
        expect(confirmedByYouTube({ ok: true, reason: "connected_account" })).toBe(false);
        expect(confirmedByYouTube({ ok: true, reason: null, platform: "youtube" })).toBe(false);
        expect(confirmedByYouTube({ ok: false, reason: "connected_account", platform: "youtube" })).toBe(false);
        expect(confirmedByYouTube(null)).toBe(false);
    });

    it("doesn't call a YouTube check confirmed by Instagram", () => {
        expect(confirmedByInstagram({ ok: true, reason: "connected_account", platform: "youtube" })).toBe(false);
        expect(confirmedByInstagram({ ok: true, reason: "connected_account", platform: "instagram" })).toBe(true);
    });
});
