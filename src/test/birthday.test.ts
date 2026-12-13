import { describe, expect, it } from "vitest";
import { isBirthday, popBalloon, allBalloonsPopped } from "@/lib/birthday";

describe("Prakriti's birthday surprise", () => {
  it("unlocks on December 13 without requiring a year", () => {
    expect(isBirthday("12", "13")).toBe(true);
    expect(isBirthday("12", "12")).toBe(false);
    expect(isBirthday("11", "13")).toBe(false);
    expect(isBirthday("", "")).toBe(false);
  });
  it("counts each balloon only once", () => {
    expect(popBalloon([0], 0)).toEqual([0]);
    expect(popBalloon([0], 1)).toEqual([0, 1]);
    expect(popBalloon([], 6)).toEqual([]);
  });
  it("unlocks the bouquet only after all six different balloons are popped", () => {
    expect(allBalloonsPopped([0, 1, 2, 3, 4])).toBe(false);
    expect(allBalloonsPopped([0, 1, 2, 3, 4, 4])).toBe(false);
    expect(allBalloonsPopped([0, 1, 2, 3, 4, 5])).toBe(true);
  });
});
