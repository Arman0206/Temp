const fs = require("fs");
const router = require("./src/router");
const diffEngine = require("./src/diff");
async function analyze(code, filename = "") {
  return router.route(code, filename);
}
async function analyzeFile(path) {
  const code = fs.readFileSync(path, "utf-8");
  return analyze(code, path);
}
function supportedLanguages() {
  return ["javascript", "python", "java", "cpp"];
}
function version() {
  return "1.0.0";
}
function diff(oldCode, newCode) {
  return diffEngine(oldCode, newCode);
}
module.exports = {
  analyze,
  analyzeFile,
  supportedLanguages,
  version,
  diff
};