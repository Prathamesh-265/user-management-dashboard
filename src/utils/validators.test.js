import { describe, it, expect } from "vitest";
import { validateForm } from "./validators";

const valid = {
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  department: "Engineering",
};

describe("validateForm", () => {
  it("returns no errors for valid input", () => {
    expect(validateForm(valid)).toEqual({});
  });

  it("requires first name", () => {
    expect(validateForm({ ...valid, firstName: "" })).toHaveProperty(
      "firstName",
    );
  });

  it("rejects first name shorter than 2 characters", () => {
    expect(validateForm({ ...valid, firstName: "A" })).toHaveProperty(
      "firstName",
    );
  });

  it("rejects first name with numbers", () => {
    expect(validateForm({ ...valid, firstName: "John123" })).toHaveProperty(
      "firstName",
    );
  });

  it("requires last name", () => {
    expect(validateForm({ ...valid, lastName: "" })).toHaveProperty("lastName");
  });

  it("rejects last name shorter than 2 characters", () => {
    expect(validateForm({ ...valid, lastName: "D" })).toHaveProperty(
      "lastName",
    );
  });

  it("requires email", () => {
    expect(validateForm({ ...valid, email: "" })).toHaveProperty("email");
  });

  it("rejects invalid email format", () => {
    expect(validateForm({ ...valid, email: "notanemail" })).toHaveProperty(
      "email",
    );
  });

  it("requires department", () => {
    expect(validateForm({ ...valid, department: "" })).toHaveProperty(
      "department",
    );
  });
});
