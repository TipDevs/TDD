import { capitalize } from "../JS_files/capitalize.js";
test("return first letter capitalized", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("return first letter capitalized and rest lowered", () => {
  expect(capitalize("capitAlize")).toBe("Capitalize");
});

test("returns empty string for non-string", () => {
  expect(capitalize(123)).toBe("");
});