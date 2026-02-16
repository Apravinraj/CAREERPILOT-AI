module.exports = {

"[project]/.next-internal/server/app/api/gemini/route/actions.js [app-rsc] (server actions loader, ecmascript)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
}}),
"[externals]/next/dist/compiled/next-server/app-route.runtime.dev.js [external] (next/dist/compiled/next-server/app-route.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/app-page.runtime.dev.js [external] (next/dist/compiled/next-server/app-page.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[project]/actions/ats-score.js [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ {"40bc74072b94dea09aa1ff2f7e37cb38e0038c968c":"generateATSScore"} */ __turbopack_context__.s({
    "generateATSScore": (()=>generateATSScore)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$app$2d$render$2f$encryption$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/app-render/encryption.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/generative-ai/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-route] (ecmascript)");
;
;
;
const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash"
});
async function /*#__TURBOPACK_DISABLE_EXPORT_MERGING__*/ generateATSScore({ resume, jobDescription }) {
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
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    generateATSScore
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerServerReference"])(generateATSScore, "40bc74072b94dea09aa1ff2f7e37cb38e0038c968c", null);
}}),
"[project]/app/api/gemini/route.js [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "POST": (()=>POST)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$actions$2f$ats$2d$score$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/actions/ats-score.js [app-route] (ecmascript)");
;
async function POST(req) {
    try {
        const { resume, jobDescription } = await req.json();
        if (!resume || !jobDescription) {
            return new Response(JSON.stringify({
                error: "Resume and Job Description are required."
            }), {
                status: 400
            });
        }
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$actions$2f$ats$2d$score$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateATSScore"])({
            resume,
            jobDescription
        });
        return new Response(JSON.stringify(result), {
            status: 200
        });
    } catch (error) {
        console.error("API Error:", error);
        return new Response(JSON.stringify({
            error: error.message || "Internal Server Error"
        }), {
            status: 500
        });
    }
}
}}),

};

//# sourceMappingURL=%5Broot%20of%20the%20server%5D__e63aface._.js.map