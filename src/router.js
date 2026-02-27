const js = require("../languages/javascript");
const py = require("../languages/python");
const java = require("../languages/java");
const cpp = require("../languages/cpp");
const formatCode = require("./formatter");
//const processSecurityAndMath = require("./securityMath");
// const securitty+
function detect(filename, code) {
  if (filename.endsWith(".js")) return { lang: "javascript", confidence: 0.95 };
  if (filename.endsWith(".py")) return { lang: "python", confidence: 0.95 };
  if (filename.endsWith(".java")) return { lang: "java", confidence: 0.95 };
  if (filename.endsWith(".cpp")) return { lang: "cpp", confidence: 0.95 };
}
async function route(code, filename) {
  const { lang, confidence } = detect(filename, code);

  const report = {
    language: lang,
    confidence,
    metadata: {
      fileName: filename,
      lines: code.split("\n").length
    },
    bugs: [],
    lint: [],
    complexity: {},
    redundancy: [],
    rawMetrics: {}
  };
  if (lang === "javascript") await js(code, report);
  if (lang === "python") await py(code, report);
  if (lang === "java") await java(code, report);
  if (lang === "cpp") await cpp(code, report);
  //report.formatted = await formatCode(code, lang);
//  await processSecurityAndMath(code, report);
  return report;
}
module.exports = { route };