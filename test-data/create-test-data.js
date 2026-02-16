const fs = require('fs');
const path = require('path');

// Sample job description
const jobDescription = `
Full Stack Developer - React & Node.js

We are looking for an experienced Full Stack Developer to join our team.

Requirements:
- 3+ years of experience with React and Node.js
- Strong knowledge of JavaScript/TypeScript
- Experience with PostgreSQL or MongoDB
- Familiarity with REST APIs and GraphQL
- Experience with Next.js is a plus
- Knowledge of AWS or cloud platforms
- Strong problem-solving skills
- Experience with Agile methodologies

Responsibilities:
- Develop and maintain web applications using React and Node.js
- Design and implement RESTful APIs
- Collaborate with cross-functional teams
- Write clean, maintainable code
- Participate in code reviews
- Optimize application performance

Nice to have:
- Experience with Docker and CI/CD
- Knowledge of microservices architecture
- Experience with Prisma ORM
- AWS certifications
`;

// Create a simple text resume (we'll encode this as base64 to simulate a PDF)
const resumeText = `
JOHN DOE
Email: john.doe@email.com | Phone: +91-9876543210
Location: Mumbai, India

PROFESSIONAL SUMMARY
Full Stack Developer with 5 years of experience in building scalable web applications using React, Node.js, and modern JavaScript frameworks.

TECHNICAL SKILLS
Frontend: React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS
Backend: Node.js, Express.js, REST APIs, GraphQL
Database: PostgreSQL, MongoDB, Prisma ORM
Tools: Git, Docker, AWS, CI/CD, Jest

WORK EXPERIENCE
Senior Full Stack Developer | Tech Solutions Pvt Ltd | Mumbai, India
January 2021 - Present
- Led development of customer-facing web application using Next.js and PostgreSQL
- Implemented RESTful APIs and microservices architecture
- Optimized application performance by 40%
- Mentored junior developers

Full Stack Developer | Digital Innovations | Bangalore, India
June 2019 - December 2020
- Developed responsive web applications using React and Node.js
- Integrated third-party APIs and payment gateways
- Implemented authentication using JWT

EDUCATION
Bachelor of Technology in Computer Science
Mumbai University | 2015 - 2019

CERTIFICATIONS
- AWS Certified Developer - Associate
- MongoDB Certified Developer
`;

// Convert to base64 (simulating a PDF)
const resumeBase64 = Buffer.from(resumeText).toString('base64');

// Create test data file
const testData = {
  resume: resumeBase64,
  jobDescription: jobDescription.trim()
};

fs.writeFileSync(
  path.join(__dirname, 'test-request.json'),
  JSON.stringify(testData, null, 2)
);

console.log('Test data created successfully!');
console.log('Resume length (base64):', resumeBase64.length);
console.log('Job description length:', jobDescription.trim().length);
