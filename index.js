<<<<<<< HEAD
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
=======
const Groq = require('groq-sdk');
const { redactAndDetect } = require('./security');
const { calculateFinalScore } = require('./math');
require("dotenv").config()
const api=process.env.API_KEY
const groq = new Groq({ apiKey: api });
async function getDeepAnalysis(cleanCode, detections, personA) {
    const prompt = `
        Act as a Senior Software Auditor. Analyze this ${personA.language} code.
        
        ### TASKS:
        1. BUGS: Identify logic errors or potential crashes.
        2. LINT: Identify style/formatting issues.
        3. REDUNDANCY: Identify dead code or duplicated logic.
        4. FORMATTED: Refactor the code. 
           - Use 4 spaces for indentation (Python) or 2 spaces (JS).
           - Output the code exactly as it would appear in a code editor.
           - DO NOT use markdown code blocks (\`\`\`).
           - Use single quotes for internal strings to maintain JSON integrity.
        5. DIFF: Brief summary of structural changes.

        ### OUTPUT FORMAT (STRICT JSON):
        {
            "bugs": ["string"],
            "lint": ["string"],
            "redundancy": ["string"],
            "aiSecurity": ["string"],
            "suggestions": [{ "line": number, "fix": "string" }],
            "formatted": "Full source code here",
            "diff": "string"
        }

        ### INPUT DATA:
        Code: ${cleanCode}
        Scanner Detections: ${JSON.stringify(detections)}
    `;

    try {
        const completion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.3-70b-versatile',
            response_format: { type: "json_object" },
            temperature: 0.1,
        });
        
        // Parsing the JSON response from Groq
        return JSON.parse(completion.choices[0].message.content);
    } catch (e) {
        return { bugs: [], lint: [], redundancy: [], aiSecurity: [], suggestions: [], formatted: cleanCode, diff: "AI Error" };
    }
}

async function analyze(personA) {
    // 1. Person B's Local Security Scan
    const { cleanCode, detections } = redactAndDetect(personA.code);

    // 2. AI Deep Audit (Bugs, Lint, Redundancy, Formatting)
    const ai = await getDeepAnalysis(cleanCode, detections, personA);

    // 3. Score Calculation
    const penalties = {
        sec: detections.length * 15,
        cplx: personA.complexity > 8 ? (personA.complexity - 8) * 5 : 0
    };
    const scoreVal = calculateFinalScore(penalties);

    // 4. Final Output Object
    return {
        language: personA.language,
        score: scoreVal.toFixed(2),
        grade: scoreVal > 85 ? "A" : scoreVal > 70 ? "B" : "C",
        bugs: ai.bugs,
        lint: ai.lint,
        security: [
            ...detections.map(d => `${d.type} (Line ${d.line})`),
            ...ai.aiSecurity
        ],
        complexity: personA.complexity,
        redundancy: ai.redundancy,
        suggestions: ai.suggestions,
        formatted: ai.formatted, // Yeh ab editor-style clean string hogi
        diff: ai.diff
    };
}
module.exports = { analyze };
>>>>>>> origin/Naidh
