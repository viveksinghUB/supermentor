// pdf.js loads these at run time for some PDFs (fonts that are not embedded, JPEG 2000 pictures).
// They are copied out of the installed package before each build, so they always match its version.
import { cpSync, rmSync } from "node:fs";

rmSync("public/pdfjs", { recursive: true, force: true });
for (const folder of ["cmaps", "standard_fonts", "wasm"]) {
  cpSync(`node_modules/pdfjs-dist/${folder}`, `public/pdfjs/${folder}`, { recursive: true });
}
