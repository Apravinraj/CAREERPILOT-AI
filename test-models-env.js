const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

// Load env manually
try {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split('\n').forEach(line => {
      const parts = line.split('=');
      if (parts.length >= 2) {
        const key = parts[0].trim();
        const value = parts.slice(1).join('=').trim().replace(/(^"|"$)/g, ''); // Remove quotes
        process.env[key] = value;
      }
    });
    console.log("Loaded .env file");
  } else {
    console.log(".env file not found");
  }
} catch (e) {
  console.log("Error loading .env:", e);
}

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("GEMINI_API_KEY not found in environment variables");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
  try {
    console.log("Attempting to test models...");
    
    // Test a known stable model first
    const modelsToTest = [
      "gemini-1.5-flash",
      "gemini-1.5-flash-001",
      "gemini-1.5-flash-002",
      "gemini-1.5-pro",
      "gemini-pro",
      "gemini-2.0-flash-exp"
    ];
    
    console.log("Testing specific models for generateContent support:");
    for (const modelName of modelsToTest) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Hello");
        const response = await result.response;
        const text = response.text();
        fs.appendFileSync('model-errors.txt', `✅ SUCCESS: ${modelName}\n`);
      } catch (error) {
        fs.appendFileSync('model-errors.txt', `❌ FAILED: ${modelName} - ${error.message}\n`);
      }
    }
  } catch (error) {
    console.error("Fatal Error:", error.message);
  }
}

listModels();
