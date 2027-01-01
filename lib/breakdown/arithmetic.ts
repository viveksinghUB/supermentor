/** Turns the page's small markup into a sum that `evaluate` can read, or null if letters are left. */
function toSum(text: string): string | null {
  let sum = text.replace(/\*\*/g, "").replace(/\[\[([^[\]]*?)\|([^[\]]*?)\]\]/g, "(($1)/($2))");
  sum = sum.replace(/\\r\{/g, "√{").replace(/[{]/g, "(").replace(/[}]/g, ")");
  sum = sum.replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/(\d),(?=\d{3}\b)/g, "$1").replace(/\s+/g, "");
  return /\d/.test(sum) && /^[\d.()+\-*/^√π]+$/.test(sum) ? sum : null;
}

/** Works out a sum with + − × ÷ powers, roots and brackets. Throws if it is not one. */
function evaluate(sum: string): number {
  let at = 0;
  const take = (mark: string) => sum[at] === mark && ++at > 0;
  function atom(): number {
    if (take("-")) return -power();
    if (take("+")) return power();
    if (take("√")) return Math.sqrt(atom());
    if (take("π")) return Math.PI;
    if (take("(")) {
      const inside = plus();
      if (!take(")")) throw new Error("bracket");
      return inside;
    }
    const digits = /^\d*\.?\d+|^\d+\.?/.exec(sum.slice(at))?.[0];
    if (!digits) throw new Error("number");
    at += digits.length;
    return Number(digits);
  }
  function power(): number {
    const base = atom();
    return take("^") ? base ** atom() : base;
  }
  function times(): number {
    let value = power();
    while (at < sum.length) {
      if (take("*")) value *= power();
      else if (take("/")) value /= power();
      else if (/[(√π]/.test(sum[at])) value *= power();
      else break;
    }
    return value;
  }
  function plus(): number {
    let value = times();
    while (at < sum.length) {
      if (take("+")) value += times();
      else if (take("-")) value -= times();
      else break;
    }
    return value;
  }
  const value = plus();
  if (at !== sum.length || !Number.isFinite(value)) throw new Error("sum");
  return value;
}

/**
 * Finds an equality between plain numbers that is false, such as "2 × 3 = 7".
 * Anything with letters or units in it is skipped, so silence does not prove that a line is right.
 */
export function wrongSum(text: string): string | null {
  // Full stops end a sentence only before a space, so decimals stay whole.
  for (const clause of text.split(/[:;≠<>≤≥]|,\s|\.\s|\.$|\b(?:and|or|so|gives|because|with|at|from|is|when|if|which|then)\b/i)) {
    let left: number | null = null;
    for (const side of clause.split(/[=≈]/)) {
      const sum = toSum(side);
      let value: number | null = null;
      try {
        value = sum ? evaluate(sum) : null;
      } catch {
        value = null;
      }
      if (value === null) {
        left = null;
        continue;
      }
      if (left !== null) {
        const size = Math.max(Math.abs(left), Math.abs(value));
        // Working is rounded to two or three figures, so only a clear difference counts.
        if (Math.abs(left - value) > size * 0.02 + 1e-30) return clause.trim();
      }
      left = value;
    }
  }
  return null;
}
