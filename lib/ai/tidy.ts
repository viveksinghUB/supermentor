const SYMBOLS: Record<string, string> = {
  times: "×", div: "÷", cdot: "·", pm: "±", degree: "°", circ: "°", theta: "θ", alpha: "α", beta: "β",
  lambda: "λ", mu: "μ", pi: "π", Omega: "Ω", omega: "ω", rho: "ρ", Delta: "Δ", rightarrow: "→", to: "→",
  leq: "≤", le: "≤", geq: "≥", ge: "≥", neq: "≠", ne: "≠", approx: "≈", infty: "∞", therefore: "∴",
  sin: "sin", cos: "cos", tan: "tan", cot: "cot", sec: "sec", csc: "cosec", log: "log", ln: "ln", quad: " ",
};

/**
 * Models slip into Markdown and LaTeX even when told not to. This turns the
 * common cases into the small markup that components/chapter/Rich.tsx draws.
 */
export function tidyAnswer(text: string) {
  return text
    .replace(/^#{1,6}\s+(.+)$/gm, (_, title: string) => `**${title.replace(/\*\*/g, "")}**`)
    .replace(/^(\s*)[-*]\s+/gm, "$1• ")
    .replace(/\\[()[\]]|\$\$?/g, "")
    .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "[[$1|$2]]")
    .replace(/\\sqrt\{/g, "\\r{")
    .replace(/\\(?:text|mathrm|mathbf)\{([^{}]*)\}/g, "$1")
    .replace(/\\([A-Za-z]+)/g, (whole, name: string) => SYMBOLS[name] ?? whole)
    .replace(/\^\{°\}|\^°/g, "°")
    .replace(/\^(-?\d+|[A-Za-z])/g, "^{$1}")
    .replace(/(?<=[A-Za-z)])_(\d+|[a-z]\b)/g, "_{$1}")
    .trimStart();
}
