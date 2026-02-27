const { analyze } = require('./index');

const personAInput = {
    language: "python",
    complexity: 15, // High complexity due to nested tries and regex
    branch: 7,
    code: `import os
import json
import io
import re
import fitz  
from PIL import Image
from google import genai

MY_API_KEY = "AIzaSyAzpE52G0zLQ7gZh6PfOyYEUPqUr0MmgCk" 

class ChargesheetAssistant:
    def __init__(self, config_path="checklists.json"):
        try:
            with open(config_path, 'r', encoding='utf-8') as f:
                self.checklists = json.load(f)
        except Exception as e:
            print(f"Config Load Error: {e}")
            self.checklists = {}
        self.client = genai.Client(api_key=MY_API_KEY)
        self.model_id = "gemini-flash-latest"

    def preprocess_noise(self, text):
        if not text: return ""
        text = re.sub(r'\\s+', ' ', text)
        text = text.replace('|', '।') 
        return text.strip()

    def process_chargesheet(self, pdf_path):
        print(f"--- Ingesting: {pdf_path} ---")
        # Imagine deep nesting here for testing guard clauses
        if pdf_path:
            if os.path.exists(pdf_path):
                images = self.pdf_to_optimized_images(pdf_path) 
                try:
                    response = self.client.models.generate_content(
                        model=self.model_id,
                        contents=["Analyze", images[:2]] 
                    )           
                    return response.text
                except Exception as e:
                    return {"error": str(e)}
        return {"error": "File not found"}`
};

async function runFinalTest() {
    console.log("🛠️  Running Final Audit on core.py...\n");

    try {
        const report = await analyze(personAInput);

        console.log("================ REPORT SUMMARY ================");
        console.log(`Grade: ${report.grade} | Score: ${report.score}`);
        console.log(`Language: ${report.language}`);
        console.log(`Bugs Found: ${report.bugs.length > 0 ? report.bugs.join(', ') : 'None'}`);
        console.log(`Complexity: ${report.complexity}`);
        console.log("================================================");

        console.log("\n🚀 FINAL FORMATTED CODE (EDITOR VIEW):");
        console.log("------------------------------------------------");
        // Bina kisi extra string symbols ke, direct code print hoga
        console.log(report.formatted);
        console.log("------------------------------------------------");

        console.log("\n🔄 DIFF SUMMARY:");
        console.log(report.diff);

    } catch (error) {
        console.error("❌ Test Failed:", error);
    }
}

runFinalTest();