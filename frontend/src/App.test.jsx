import { describe, expect, it } from "vitest";

describe("frontend smoke test", () => {
  it("has a working test harness", () => {
    expect("Employee Management Portal").toContain("Employee");
  });
});
