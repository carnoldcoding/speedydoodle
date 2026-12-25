import { describe, expect, it } from "vitest";
import { startShare } from "./reveal";

describe("the share of a part that must be on the screen before it starts", () => {
  it("is 80 pixels for a tall section", () => {
    expect(startShare(2000)).toBe(0.04);
  });
  it("is 20% for a section where 20% is less than 80 pixels", () => {
    expect(startShare(300)).toBe(0.2);
  });
  it("follows the distance that a part asks for", () => {
    expect(startShare(400, 20)).toBe(0.05);
  });
  it("is 20% for a part with no height", () => {
    expect(startShare(0)).toBe(0.2);
  });
});
