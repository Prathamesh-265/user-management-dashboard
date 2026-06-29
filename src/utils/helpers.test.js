import { describe, it, expect } from "vitest";
import { mapApiUser, generateId } from "./helpers";

describe("mapApiUser", () => {
  const user = { id: 1, name: "John Doe", email: "john@example.com" };

  it("splits full name into first and last", () => {
    const mapped = mapApiUser(user, 0);
    expect(mapped.firstName).toBe("John");
    expect(mapped.lastName).toBe("Doe");
  });

  it("handles single word name", () => {
    const mapped = mapApiUser({ ...user, name: "Madonna" }, 0);
    expect(mapped.firstName).toBe("Madonna");
    expect(mapped.lastName).toBe("");
  });

  it("preserves id and email", () => {
    const mapped = mapApiUser(user, 0);
    expect(mapped.id).toBe(1);
    expect(mapped.email).toBe("john@example.com");
  });

  it("assigns a department from the list", () => {
    const mapped = mapApiUser(user, 0);
    expect(mapped.department).toBeTruthy();
  });
});

describe("generateId", () => {
  it("returns a number", () => {
    expect(typeof generateId()).toBe("number");
  });

  it("generates unique ids", () => {
    expect(generateId()).not.toBe(generateId());
  });
});
