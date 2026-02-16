"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export async function generateATSScore({ resume, jobDescription }) {
  if (!resume || !jobDescription) {
    throw new Error("Missing resume or job description.");
  }

  const prompt = `
    You are an ATS (Applicant Tracking System) analyzer. Analyze the given resume against the job description and provide an ATS score (0-100) indicating how well the resume matches the job requirements.
    
    The resume is provided as a Base64 encoded PDF. You need to extract and analyze the text content from it.
    
    Resume (Base64 Encoded PDF): ${resume}
    Job Description: ${jobDescription}

    IMPORTANT: ONLY return the response in the following JSON format without any additional text, markdown formatting, or code blocks:
    {
      "score": number,
      "strengths": [string],
      "improvements": [string],
      "missingKeywords": [string]
    }
  `;

  try {
    console.log("Generating ATS score...");
    console.log("Job Description length:", jobDescription.length);
    console.log("Resume Base64 length:", resume.length);
    
    const response = await model.generateContent(prompt);
    
    if (!response || !response.response) {
      throw new Error("Invalid response from Gemini API");
    }
    
    const textResponse = response.response.candidates[0].content.parts[0].text;
    console.log("Raw Gemini response:", textResponse);
    
    const cleanedResponse = textResponse.replace(/```(?:json)?\n?/g, "").trim();
    const parsedResult = JSON.parse(cleanedResponse);
    
    console.log("Successfully generated ATS score:", parsedResult.score);
    return parsedResult;
  } catch (error) {
    console.error("Error generating ATS score:");
    console.error("Error type:", error.constructor.name);
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);
    
    if (error instanceof SyntaxError) {
      throw new Error("Failed to parse AI response. The AI did not return valid JSON.");
    } else if (error.message?.includes("API")) {
      throw new Error(`Gemini API error: ${error.message}`);
    } else {
      throw new Error(`Failed to generate ATS score: ${error.message}`);
    }
  }
}