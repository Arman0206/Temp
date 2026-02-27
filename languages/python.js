module.exports = function analyzePython(code, report) {
  const lines = code.split("\n");
  let complexity = 0;
  let declared = new Set();
  let used = new Set();
  let indentStack = [0];
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    // Skip empty lines or comments
    if (!trimmed || trimmed.startsWith("#")) return;
    // Cyclomatic complexity detection
    if (
      trimmed.startsWith("if ") ||
      trimmed.startsWith("elif ") ||
      trimmed.startsWith("for ") ||
      trimmed.startsWith("while ") ||
      trimmed.includes(" and ") ||
      trimmed.includes(" or ")
    ) {
      complexity++;
    }
    // Function detection
    if (trimmed.startsWith("def ")) {
      // Optional: could track function names for metrics
    }
    // Variable declaration detection (simple heuristic: name = ...)
    const varMatch = trimmed.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=/);
    if (varMatch) declared.add(varMatch[1]);
    // Variable usage detection
    declared.forEach((v) => {
      if (trimmed.includes(v)) used.add(v);
    });
    // Track indentation for deep nesting
    const indent = line.search(/\S|$/); // index of first non-space
    if (indent > indentStack[indentStack.length - 1]) {
      indentStack.push(indent);
      if (indentStack.length - 1 > 3) {
        report.lint.push({
          rule: "deep-nesting",
          message: `Nesting level > 3 at line ${idx + 1}`,
          line: idx + 1,
          severity: "warning"
        });
      }
    } else {
      while (indent < indentStack[indentStack.length - 1]) {
        indentStack.pop();
      }
    }
  });
  // Unused variable detection
  declared.forEach((v) => {
    if (!used.has(v)) {
      report.lint.push({
        rule: "unused-variable",
        message: `Variable '${v}' assigned but never used`,
        severity: "warning"
      });
    }
  });
  // Cyclomatic complexity
  report.complexity.cyclomatic = complexity + 1;
  // Optional: you can add more metrics here
};