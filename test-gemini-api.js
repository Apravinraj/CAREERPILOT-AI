const fs = require('fs');

async function testApi() {
  try {
    console.log('Reading test data...');
    const data = JSON.parse(fs.readFileSync('test-data/test-request.json', 'utf8'));
    
    console.log('Sending request to API...');
    const response = await fetch('http://localhost:3000/api/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    
    console.log('Response status:', response.status);
    
    const responseData = await response.json();
    console.log('Response data:', JSON.stringify(responseData, null, 2));
    
  } catch (error) {
    console.error('Test failed:', error.message);
    if (error.cause) console.error('Cause:', error.cause);
  }
}

testApi();
