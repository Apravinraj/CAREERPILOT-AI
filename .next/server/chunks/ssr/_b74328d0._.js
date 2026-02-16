module.exports = {

"[project]/actions/jobs.js [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ {"40ffa90b49c44e7a14fd19dcc220699e4110ca2626":"getActiveJobs"} */ __turbopack_context__.s({
    "getActiveJobs": (()=>getActiveJobs)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$app$2d$render$2f$encryption$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/app-render/encryption.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
// Sample jobs data
const sampleJobs = [
    {
        id: "1",
        title: "Senior Software Engineer",
        company: "TechCorp India",
        location: "Bangalore",
        salary: "₹25,00,000 - ₹35,00,000",
        description: "Looking for an experienced software engineer with strong skills in React, Node.js, and cloud technologies.",
        applyLink: "https://www.linkedin.com/jobs/view/senior-software-engineer-at-techcorp",
        industry: "tech-software-development",
        postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days ago
    },
    {
        id: "2",
        title: "Data Analyst",
        company: "Analytics Pro",
        location: "Hyderabad",
        salary: "₹12,00,000 - ₹18,00,000",
        description: "Join our data team to analyze and interpret complex data sets using SQL, Python, and visualization tools.",
        applyLink: "https://www.linkedin.com/jobs/view/data-analyst-at-analytics-pro",
        industry: "tech-data-science",
        postedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() // 1 day ago
    },
    {
        id: "3",
        title: "Product Manager",
        company: "Innovation Tech",
        location: "Mumbai",
        salary: "₹20,00,000 - ₹30,00,000",
        description: "Lead product development initiatives and work with cross-functional teams to deliver outstanding user experiences.",
        applyLink: "https://www.linkedin.com/jobs/view/product-manager-at-innovation-tech",
        industry: "tech-product-management",
        postedDate: new Date().toISOString() // Today
    },
    {
        id: "4",
        title: "Frontend Developer",
        company: "WebTech Solutions",
        location: "Delhi",
        salary: "₹15,00,000 - ₹25,00,000",
        description: "Create responsive and interactive web applications using React, TypeScript, and modern CSS frameworks.",
        applyLink: "https://www.linkedin.com/jobs/view/frontend-developer-at-webtech",
        industry: "tech-software-development",
        postedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days ago
    },
    {
        id: "5",
        title: "Backend Developer",
        company: "ServerPro India",
        location: "Pune",
        salary: "₹18,00,000 - ₹28,00,000",
        description: "Develop scalable backend services using Node.js, Express, and PostgreSQL. Experience with AWS required.",
        applyLink: "https://www.linkedin.com/jobs/view/backend-developer-at-serverpro",
        industry: "tech-software-development",
        postedDate: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() // 12 hours ago
    }
];
async function /*#__TURBOPACK_DISABLE_EXPORT_MERGING__*/ getActiveJobs(industry = null) {
    try {
        console.log("Starting getActiveJobs function");
        let jobs = [
            ...sampleJobs
        ];
        // Filter by industry if specified
        if (industry) {
            jobs = jobs.filter((job)=>job.industry === industry);
        }
        // Sort by posted date
        jobs.sort((a, b)=>new Date(b.postedDate) - new Date(a.postedDate));
        console.log("Found jobs:", jobs);
        return jobs;
    } catch (error) {
        console.error("Error in getActiveJobs:", error);
        return []; // Return empty array instead of throwing error
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getActiveJobs
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getActiveJobs, "40ffa90b49c44e7a14fd19dcc220699e4110ca2626", null);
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
"[project]/app/(main)/job-alert/page.jsx (client reference/proxy) <module evaluation>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2d$edge$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server-edge.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2d$edge$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/(main)/job-alert/page.jsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/(main)/job-alert/page.jsx <module evaluation>", "default");
}}),
"[project]/app/(main)/job-alert/page.jsx (client reference/proxy)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2d$edge$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server-edge.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2d$edge$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/(main)/job-alert/page.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/(main)/job-alert/page.jsx", "default");
}}),
"[project]/app/(main)/job-alert/page.jsx [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$job$2d$alert$2f$page$2e$jsx__$28$client__reference$2f$proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/app/(main)/job-alert/page.jsx (client reference/proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$job$2d$alert$2f$page$2e$jsx__$28$client__reference$2f$proxy$29$__ = __turbopack_context__.i("[project]/app/(main)/job-alert/page.jsx (client reference/proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f28$main$292f$job$2d$alert$2f$page$2e$jsx__$28$client__reference$2f$proxy$29$__);
}}),
"[project]/app/(main)/job-alert/page.jsx [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/app/(main)/job-alert/page.jsx [app-rsc] (ecmascript)"));
}}),

};

//# sourceMappingURL=_b74328d0._.js.map