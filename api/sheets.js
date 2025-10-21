export default async function handler(request, response) {
  // Your hidden Google Sheets URL
  const SHEETS_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT2ucStibabUydn-ynNMKlnoLgGkNgYLelZ861_WKsllOQEh7t69He8ZmbADEPX97puRb5suHzmqm0H/pub?gid=0&single=true&output=csv';
  
  try {
    const sheetsResponse = await fetch(SHEETS_URL);
    const csvData = await sheetsResponse.text();
    
    // Enable CORS
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Content-Type', 'application/json');
    
    response.status(200).json({
      success: true,
      data: csvData
    });
    
  } catch (error) {
    response.status(500).json({
      success: false,
      error: 'Failed to fetch data from Google Sheets'
    });
  }
}