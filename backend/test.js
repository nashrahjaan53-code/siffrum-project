// const db = require("./db");

// async function testDB() {
//   try {
//     const result = await db.query("SELECT version();");
//     console.log("PostgreSQL Connected ✅");
//     console.log(result.rows);
//   } catch (error) {
//     console.error("Error:", error);
//   }
// }

// testDB();
import fetch from 'node-fetch';
// If you don't have node-fetch installed, use this instead:
// const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function createSuperAdmin() {
  try {
    console.log('📡 Sending request to create super admin...');
    
    const response = await fetch('http://localhost:5000/api/admin/create-super-admin', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'super@admin.com',
        password: 'Super123!',
        name: 'Super Admin'
      })
    });
    
    const data = await response.json();
    console.log('✅ Response Status:', response.status);
    console.log('✅ Response Data:', data);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

createSuperAdmin();