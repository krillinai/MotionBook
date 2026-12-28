// Keep the distributed bilingual fixtures ASCII while passing real Unicode
// (including punctuation, line breaks and full-width signs) to the planner.
export function fixtureText(text) {
  return text.replace(/&#x([0-9a-f]{4});/gi, (raw, hex) => {
    const char = String.fromCharCode(parseInt(hex,16));
    return /[\p{Script=Han}\u3000-\u303f\uff01-\uff60]/u.test(char) ? char : raw;
  });
}
