import { describe, expect, it } from "vitest";
import { confirmedByInstagram, formatCount, formatPercent } from "./utils";

describe("Instagram numbers", () => {
    it("shows ratios as percentages", () => {
        expect(formatPercent(0.0432)).toBe("4.3%");
        expect(formatPercent(0.23)).toBe("23%");
        expect(formatPercent(null)).toBe("—");
    });

    it("shows counts the Indian way, and a dash when missing", () => {
        expect(formatCount(125000)).toBe("1,25,000");
        expect(formatCount(undefined)).toBe("—");
    });

    it("says confirmed by Instagram only for the connected-account check", () => {
        expect(confirmedByInstagram({ ok: true, reason: "connected_account" })).toBe(true);
        expect(confirmedByInstagram({ ok: true, reason: null })).toBe(false);
        expect(confirmedByInstagram({ ok: false, reason: "connected_account" })).toBe(false);
        expect(confirmedByInstagram(null)).toBe(false);
    });
});
