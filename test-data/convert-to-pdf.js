const fs = require('fs');
const path = require('path');
const html2pdf = require('html2pdf.js');

// Read the HTML file
const htmlPath = path.join(__dirname, 'test-data', 'sample-resume.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');

// Create PDF using html2pdf.js
const element = htmlContent;
const opt = {
  margin: 10,
  filename: 'sample-resume.pdf',
  image: { type: 'jpeg', quality: 0.98 },
  html2canvas: { scale: 2 },
  jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
};

html2pdf().set(opt).from(element).save();
console.log('PDF created successfully!');
