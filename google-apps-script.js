/**
 * Google Apps Script Web App for Recruitment Form
 * 
 * INSTRUCTIONS:
 * 1. Open your Google Sheet
 * 2. Go to Extensions > Apps Script
 * 3. Delete the default code and paste this script
 * 4. Replace 'YOUR_SHEET_NAME' with your actual sheet name (usually 'Sheet1')
 * 5. Click Deploy > New deployment
 * 6. Select type: Web app
 * 7. Set Execute as: Me
 * 8. Set Who has access: Anyone
 * 9. Click Deploy
 * 10. Copy the Web app URL and use it in your form
 */

function doPost(e) {
  try {
    // Parse the JSON data from the POST request
    const data = JSON.parse(e.postData.contents);
    
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // If this is the first row, add headers
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Title',
        'Location',
        'Keyword',
        'Job Description',
        'Organisation Location',
        'Seniority'
      ]);
    }
    
    // Append the form data as a new row
    sheet.appendRow([
      new Date(),
      data.title,
      data.location,
      data.keyword,
      data.jobDescription,
      data.organisationLocation,
      data.seniority
    ]);
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Data saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Test function to verify the script works
function testDoPost() {
  const mockEvent = {
    postData: {
      contents: JSON.stringify({
        title: 'Test Title',
        location: 'Test Location',
        keyword: 'Test Keyword',
        jobDescription: 'Test Description',
        organisationLocation: 'Test Org Location',
        seniority: 'senior'
      })
    }
  };
  
  const result = doPost(mockEvent);
  Logger.log(result.getContent());
}

