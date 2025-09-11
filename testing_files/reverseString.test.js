import { reverseString } from '../JS_files/reverseString';
test("returns empty string for non-string", () => {
    expect(reverseString(123)).toBe("");
});
test("return reversed string with letters", () => {
    expect(reverseString("hello")).toBe("olleh");
});
test("return reversed string with numeric string", () => {
    expect(reverseString("123")).toBe("321");
});