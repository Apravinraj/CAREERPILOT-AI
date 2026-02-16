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
  }
} catch (e) {
  console.log("Error loading .env:", e);
}

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("No API key found");
  process.exit(1);
}

async function listModels() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.models) {
      console.log("✅ Available Models:");
      data.models.forEach(model => {
        console.log(`- ${model.name.replace('models/', '')} (${model.version}) [Methods: ${model.supportedGenerationMethods.join(', ')}]`);
      });
      
      const contentModels = data.models.filter(m => m.supportedGenerationMethods.includes('generateContent'));
      console.log(`\n✅ Found ${contentModels.length} models supporting generateContent`);
      
      // Save to file
      const modelNames = contentModels.map(m => m.name.replace('models/', '')).join('\n');
      fs.writeFileSync('available-models.txt', modelNames);
      
    } else {
      console.log("❌ No models found or error response:", JSON.stringify(data, null, 2));
    }
  } catch (error) {
    console.error("❌ Error fetching models:", error.message);
  }
}

listModels();
