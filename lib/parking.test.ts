import { describe, expect, it } from "vitest";
import { calcFee, durationText, fmtDate, parseLocal, rupiah } from "./parking";

describe("calcFee", () => {
  it.each([
    [-10, 0], [0, 0], [1, 5000], [3599, 5000], [3600, 5000],
    [3601, 9000], [7200, 9000], [7201, 13000], [3 * 3600, 13000], [10 * 3600, 5000 + 9 * 4000],
  ])("%i sec -> Rp %i", (sec, fee) => expect(calcFee(sec)).toBe(fee));
});

describe("durationText", () => {
  it("splits hours, minutes, seconds", () => expect(durationText(3725)).toBe("1 hours 2 minutes 5 seconds"));
  it("clamps negative to zero", () => expect(durationText(-5)).toBe("0 hours 0 minutes 0 seconds"));
  it("handles more than a day", () => expect(durationText(90061)).toBe("25 hours 1 minutes 1 seconds"));
});

describe("parseLocal / fmtDate", () => {
  it("parses with and without seconds", () => {
    expect(fmtDate(parseLocal("2025-03-09T08:05:07")!)).toBe("09 Mar 2025 08:05:07");
    expect(fmtDate(parseLocal("2025-12-31T23:59")!)).toBe("31 Dec 2025 23:59:00");
  });
  it.each(["", "2025-03-09", "2025-03-09 08:05", "09/03/2025T08:05", "2025-3-9T8:5"])("rejects %j", (v) => expect(parseLocal(v)).toBeNull());
  it("duration between two parsed times feeds calcFee", () => {
    const a = parseLocal("2025-03-09T08:00:00")!, b = parseLocal("2025-03-09T10:00:01")!;
    expect(calcFee((b.getTime() - a.getTime()) / 1000)).toBe(5000 + 2 * 4000);
  });
});

describe("rupiah", () => {
  it("uses Indonesian thousands separators", () => expect(rupiah(1234567)).toBe("1.234.567"));
});
