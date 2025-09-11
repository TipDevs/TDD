import { analyzeArray } from "../JS_files/analyzeArray";
test("returns an objects of properties: average, min, max, and length", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});

test("type not an array", () => {
  expect(() => analyzeArray({} || "")).toThrow("Array is expected");
});
test("type is Array but contains non-numeric value", () => {
  expect(() => analyzeArray([12, "3", "c"])).toThrow(
    "Array can only contain numbers"
  );
});
