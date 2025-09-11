import { caesarCipher } from '../JS_files/caesarCipher';
test("wrapping from z to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
});
test("negative shift", () => {
    expect(caesarCipher("abc", -3)).toBe("xyz");
});
test("case preservation", () => {
    expect(caesarCipher("HeLLo", 3)).toBe('KhOOr');
});
test("Punctuation, spaces, and other non-alphabetical characters should remain unchanged", () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});
