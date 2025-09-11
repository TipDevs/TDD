import { calculator } from '../JS_files/calculator';
test("adds two numeric value together", () => {
    expect(calculator.add(2, 3)).toBe(5);
});
test("adds decimal numeric value together", () => {
    expect(calculator.add(1.2, 3)).toBe(4.2);
});
test("multiply two numeric value together", () => {
    expect(calculator.multiply(2, 3)).toBe(6);
});
test("multiply decimal numeric value together", () => {
    expect(calculator.multiply(1.2, 3.6)).toBe(4.32);
});
test("divides two numeric value from each other", () => {
    expect(calculator.divide(6, 3)).toBe(2);
});
test("divides decimal numeric value from each other", () => {
    expect(calculator.divide(3.6, 1.2)).toBe(3);
});

test("subtracts two numeric value from each other", () => {
    expect(calculator.subtract(6, 3)).toBe(3);
});
test("subtracts decimal numeric value from each other", () => {
    expect(calculator.subtract(3.6, 1.2)).toBeCloseTo(2.4);
});