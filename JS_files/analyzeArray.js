export function analyzeArray(arr) {
  if (!Array.isArray(arr)) return "Error: Array is expected";
  if (arr.some((num) => typeof num !== "number"))
    return "Error: Array can only contain numbers";
  return {
    average: arr.reduce((acc, num) => acc + num, 0) / arr.length,
    min: arr.reduce((acc, num) => (num < acc ? num : acc), Infinity),
    max: arr.reduce((acc, num) => (num > acc ? num : acc), -Infinity),
    length: arr.length,
  };
}
