const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  try {
    // Try to list available models
    console.log("Attempting to list available models...");
    
    // Try different model names that might work
    const modelNamesToTry = [
      "gemini-pro",
      "gemini-1.5-pro",
      "gemini-1.5-flash-001",
      "gemini-1.5-flash-002",
      "gemini-1.5-flash",
      "gemini-1.5-flash-latest",
      "models/gemini-1.5-flash",
      "models/gemini-pro"
    ];
    
    for (const modelName of modelNamesToTry) {
      try {
        console.log(`\nTrying model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Hello, respond with just 'OK'");
        const response = await result.response;
        const text = response.text();
        console.log(`✓ SUCCESS with ${modelName}: ${text}`);
        break;
      } catch (error) {
        console.log(`✗ FAILED with ${modelName}: ${error.message}`);
      }
    }
  } catch (error) {
    console.error("Error:", error.message);
  }
}

listModels();
