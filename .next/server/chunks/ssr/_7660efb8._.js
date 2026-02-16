module.exports = {

"[project]/actions/role-mentor.js [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ {"0045b56b09eb4f01fb3a34724722e1133e94efb791":"resetRoleMentor","00a059eeb7beb3c73a35c729f426cbddfda4654917":"getCompletedRoleMentors","00b9b37e20a8f2c1c0bb1b4c3fa45a9f543a352835":"getRoleMentor","4059a52147eb376e01e0fbac15a25a6c154e411485":"deleteCompletedRoleMentor","409656eca1ca6d94b4b17928a9fc6a4d9cf4ddef40":"createRoleMentor","40ceefc5b4069fce2511a3eac661fa9f089ec55fec":"completeTask"} */ __turbopack_context__.s({
    "completeTask": (()=>completeTask),
    "createRoleMentor": (()=>createRoleMentor),
    "deleteCompletedRoleMentor": (()=>deleteCompletedRoleMentor),
    "getCompletedRoleMentors": (()=>getCompletedRoleMentors),
    "getRoleMentor": (()=>getRoleMentor),
    "resetRoleMentor": (()=>resetRoleMentor)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$app$2d$render$2f$encryption$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/app-render/encryption.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$app$2d$router$2f$server$2f$currentUser$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@clerk/nextjs/dist/esm/app-router/server/currentUser.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/generative-ai/dist/index.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
;
;
const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash"
});
// Debug function
const debugDB = (message, data)=>{
    if ("TURBOPACK compile-time truthy", 1) {
        console.log(`[DB Debug] ${message}:`, data);
    }
};
async function /*#__TURBOPACK_DISABLE_EXPORT_MERGING__*/ createRoleMentor(role) {
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$app$2d$router$2f$server$2f$currentUser$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["currentUser"])();
        if (!user) {
            throw new Error("User not authenticated");
        }
        debugDB("Current user", user);
        // Debug Prisma instance
        if ("TURBOPACK compile-time truthy", 1) {
            console.log("Prisma DB instance:", !!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"]);
        }
        const dbUser = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].user.findUnique({
            where: {
                clerkUserId: user.id
            }
        });
        debugDB("Found DB user", dbUser);
        if (!dbUser) {
            throw new Error("User not found in database");
        }
        // Generate learning path using AI
        const prompt = `
      Create a detailed 30-day learning path for becoming a ${role}. 
      Return the response in the following JSON format:
      {
        "tasks": [
          {
            "day": number,
            "title": "string",
            "description": "string"
          }
        ]
      }
      
      Each day should have 2-3 tasks that build upon each other.
      The tasks should be specific, actionable, and include resources or links when possible.
      Focus on practical learning and hands-on projects.
    `;
        const result = await model.generateContent(prompt);
        const text = result.response.candidates[0].content.parts[0].text || "";
        // Improved JSON extraction
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error("Failed to generate valid JSON learning path");
        }
        const cleanedText = jsonMatch[0];
        const learningPath = JSON.parse(cleanedText);
        if (!learningPath || !Array.isArray(learningPath.tasks)) {
            throw new Error("Invalid learning path format from AI");
        }
        debugDB("Generated learning path", learningPath);
        // Create role mentor and tasks
        const roleMentor = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleMentor.create({
            data: {
                userId: dbUser.id,
                role,
                tasks: {
                    create: learningPath.tasks.map((task)=>({
                            title: task.title,
                            description: task.description,
                            day: task.day
                        }))
                }
            }
        });
        debugDB("Created role mentor", roleMentor);
        return roleMentor;
    } catch (error) {
        console.error("Error in createRoleMentor:", error);
        debugDB("Error details", {
            message: error.message,
            stack: error.stack,
            code: error.code
        });
        throw new Error(error.message || "Failed to create role mentor");
    }
}
async function /*#__TURBOPACK_DISABLE_EXPORT_MERGING__*/ getRoleMentor() {
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$app$2d$router$2f$server$2f$currentUser$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["currentUser"])();
        if (!user) {
            throw new Error("User not authenticated");
        }
        debugDB("Current user", user);
        // Debug Prisma instance
        if ("TURBOPACK compile-time truthy", 1) {
            console.log("Prisma DB instance:", !!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"]);
        }
        const dbUser = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].user.findUnique({
            where: {
                clerkUserId: user.id
            }
        });
        debugDB("Found DB user", dbUser);
        if (!dbUser) {
            throw new Error("User not found in database");
        }
        const roleMentor = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleMentor.findFirst({
            where: {
                userId: dbUser.id,
                status: "active"
            },
            include: {
                tasks: {
                    orderBy: {
                        day: 'asc'
                    }
                }
            }
        });
        debugDB("Found role mentor", roleMentor);
        return roleMentor;
    } catch (error) {
        console.error("Error in getRoleMentor:", error);
        debugDB("Error details", {
            message: error.message,
            stack: error.stack,
            code: error.code
        });
        throw new Error(error.message || "Failed to retrieve role mentor");
    }
}
async function /*#__TURBOPACK_DISABLE_EXPORT_MERGING__*/ completeTask(taskId) {
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$app$2d$router$2f$server$2f$currentUser$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["currentUser"])();
        if (!user) {
            throw new Error("User not authenticated");
        }
        debugDB("Current user", user);
        // Debug Prisma instance
        if ("TURBOPACK compile-time truthy", 1) {
            console.log("Prisma DB instance:", !!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"]);
        }
        const dbUser = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].user.findUnique({
            where: {
                clerkUserId: user.id
            }
        });
        debugDB("Found DB user", dbUser);
        if (!dbUser) {
            throw new Error("User not found in database");
        }
        const task = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleTask.update({
            where: {
                id: taskId,
                roleMentor: {
                    userId: dbUser.id
                }
            },
            data: {
                isCompleted: true,
                completedAt: new Date()
            }
        });
        debugDB("Updated task", task);
        // Check if all tasks for the current day are completed
        const roleMentor = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleMentor.findFirst({
            where: {
                userId: dbUser.id,
                status: "active"
            },
            include: {
                tasks: {
                    where: {
                        day: task.day
                    }
                }
            }
        });
        debugDB("Found role mentor for day check", roleMentor);
        const allTasksCompleted = roleMentor.tasks.every((t)=>t.isCompleted);
        if (allTasksCompleted) {
            // Find the last day of the learning path
            const maxDayResult = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleTask.aggregate({
                where: {
                    roleMentorId: roleMentor.id
                },
                _max: {
                    day: true
                }
            });
            const lastDay = maxDayResult._max.day || 0;
            if (task.day >= lastDay) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleMentor.update({
                    where: {
                        id: roleMentor.id
                    },
                    data: {
                        status: "completed"
                    }
                });
                debugDB("Marked role mentor as completed", roleMentor.id);
            } else {
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleMentor.update({
                    where: {
                        id: roleMentor.id
                    },
                    data: {
                        currentDay: roleMentor.currentDay + 1
                    }
                });
                debugDB("Updated role mentor day", roleMentor.currentDay + 1);
            }
        }
        return task;
    } catch (error) {
        console.error("Error in completeTask:", error);
        debugDB("Error details", {
            message: error.message,
            stack: error.stack,
            code: error.code
        });
        throw new Error(error.message || "Failed to complete task");
    }
}
async function /*#__TURBOPACK_DISABLE_EXPORT_MERGING__*/ resetRoleMentor() {
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$app$2d$router$2f$server$2f$currentUser$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["currentUser"])();
        if (!user) {
            throw new Error("User not authenticated");
        }
        debugDB("Current user", user);
        // Debug Prisma instance
        if ("TURBOPACK compile-time truthy", 1) {
            console.log("Prisma DB instance:", !!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"]);
        }
        const dbUser = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].user.findUnique({
            where: {
                clerkUserId: user.id
            }
        });
        debugDB("Found DB user", dbUser);
        if (!dbUser) {
            throw new Error("User not found in database");
        }
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleMentor.updateMany({
            where: {
                userId: dbUser.id,
                status: "active"
            },
            data: {
                status: "completed"
            }
        });
        debugDB("Reset role mentor result", result);
        return result;
    } catch (error) {
        console.error("Error in resetRoleMentor:", error);
        debugDB("Error details", {
            message: error.message,
            stack: error.stack,
            code: error.code
        });
        throw new Error(error.message || "Failed to reset role mentor");
    }
}
async function /*#__TURBOPACK_DISABLE_EXPORT_MERGING__*/ getCompletedRoleMentors() {
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$app$2d$router$2f$server$2f$currentUser$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["currentUser"])();
        if (!user) {
            throw new Error("User not authenticated");
        }
        const dbUser = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].user.findUnique({
            where: {
                clerkUserId: user.id
            }
        });
        if (!dbUser) {
            throw new Error("User not found in database");
        }
        const completedMentors = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleMentor.findMany({
            where: {
                userId: dbUser.id,
                status: "completed"
            },
            include: {
                tasks: true
            },
            orderBy: {
                updatedAt: 'desc'
            }
        });
        return completedMentors;
    } catch (error) {
        console.error("Error in getCompletedRoleMentors:", error);
        throw new Error(error.message || "Failed to retrieve completed role mentors");
    }
}
async function /*#__TURBOPACK_DISABLE_EXPORT_MERGING__*/ deleteCompletedRoleMentor(roleMentorId) {
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$app$2d$router$2f$server$2f$currentUser$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["currentUser"])();
        if (!user) {
            throw new Error("User not authenticated");
        }
        const dbUser = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].user.findUnique({
            where: {
                clerkUserId: user.id
            }
        });
        if (!dbUser) {
            throw new Error("User not found in database");
        }
        // First, delete all tasks associated with the role mentor
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleTask.deleteMany({
            where: {
                roleMentorId: roleMentorId
            }
        });
        // Then delete the role mentor
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"].roleMentor.delete({
            where: {
                id: roleMentorId,
                userId: dbUser.id,
                status: "completed" // Only allow deletion of completed paths
            }
        });
        return true;
    } catch (error) {
        console.error("Error in deleteCompletedRoleMentor:", error);
        throw new Error(error.message || "Failed to delete completed role mentor");
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    createRoleMentor,
    getRoleMentor,
    completeTask,
    resetRoleMentor,
    getCompletedRoleMentors,
    deleteCompletedRoleMentor
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createRoleMentor, "409656eca1ca6d94b4b17928a9fc6a4d9cf4ddef40", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getRoleMentor, "00b9b37e20a8f2c1c0bb1b4c3fa45a9f543a352835", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(completeTask, "40ceefc5b4069fce2511a3eac661fa9f089ec55fec", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(resetRoleMentor, "0045b56b09eb4f01fb3a34724722e1133e94efb791", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCompletedRoleMentors, "00a059eeb7beb3c73a35c729f426cbddfda4654917", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteCompletedRoleMentor, "4059a52147eb376e01e0fbac15a25a6c154e411485", null);
}}),
"[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript)"));
}}),
"[project]/app/layout.js [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.js [app-rsc] (ecmascript)"));
}}),
"[project]/app/not-found.jsx [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/app/not-found.jsx [app-rsc] (ecmascript)"));
}}),
"[project]/app/(main)/layout.jsx [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/app/(main)/layout.jsx [app-rsc] (ecmascript)"));
}}),
"[project]/app/(main)/role-mentor/page.jsx (client reference/proxy) <module evaluation>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2d$edge$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server-edge.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2d$edge$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/(main)/role-mentor/page.jsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/(main)/role-mentor/page.jsx <module evaluation>", "default");
}}),
"[project]/app/(main)/role-mentor/page.jsx (client reference/proxy)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2d$edge$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server-edge.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2d$edge$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/(main)/role-mentor/page.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/(main)/role-mentor/page.jsx", "default");
}}),
"[project]/app/(main)/role-mentor/page.jsx [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$role$2d$mentor$2f$page$2e$jsx__$28$client__reference$2f$proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/app/(main)/role-mentor/page.jsx (client reference/proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$role$2d$mentor$2f$page$2e$jsx__$28$client__reference$2f$proxy$29$__ = __turbopack_context__.i("[project]/app/(main)/role-mentor/page.jsx (client reference/proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$role$2d$mentor$2f$page$2e$jsx__$28$client__reference$2f$proxy$29$__);
}}),
"[project]/app/(main)/role-mentor/page.jsx [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/app/(main)/role-mentor/page.jsx [app-rsc] (ecmascript)"));
}}),

};

//# sourceMappingURL=_7660efb8._.js.map