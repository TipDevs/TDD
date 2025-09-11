function stringToArray(str) {
  return str.split("");
}
function processor(str, key) {
  return stringToArray(str).map((char) => {
    if (/[a-zA-Z]/.test(char)) {
      let isUpper = char === char.toUpperCase();
      let base = isUpper ? "A".charCodeAt(0) : "a".charCodeAt(0);
      return String.fromCharCode(
        (((char.charCodeAt(0) - base + key)% 26 + 26) % 26) + base
      );
    }
    return char;
  });
}
export function caesarCipher(str, key) {
  return processor(str, key).join("");
}
