# Google Sheets Integration Guide

## Option 1: Direct Google Sheets Integration (Using Google Apps Script)

### Step 1: Create Google Apps Script Web App

1. **Open your Google Sheet** (or create a new one)
2. **Go to Extensions > Apps Script**
3. **Delete the default code** and paste the code from `google-apps-script.js`
4. **Save the script** (File > Save or Ctrl+S)
5. **Click Deploy > New deployment**
6. **Select type:** Web app
7. **Set Execute as:** Me
8. **Set Who has access:** Anyone
9. **Click Deploy**
10. **Copy the Web app URL** (it will look like: `https://script.google.com/macros/s/...`)

### Step 2: Update Your Form

In `RecruitmentForm.jsx`, replace the webhook URL on **line 83**:

```jsx
const webhookUrl = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';
```

**Example:**
```jsx
const webhookUrl = 'https://script.google.com/macros/s/AKfycby.../exec';
```

### Step 3: Test the Integration

1. Fill out the form
2. Click "Start"
3. Check your Google Sheet - the data should appear in a new row

---

## Option 2: Use n8n (Already Set Up)

If you want to keep using your n8n webhook (`https://toobasparkai.app.n8n.cloud/webhook/hr-lead`), you can configure n8n to write to Google Sheets:

### In n8n:

1. **Add a Google Sheets node** after your webhook trigger
2. **Configure the Google Sheets node:**
   - Operation: Append
   - Spreadsheet: Select your Google Sheet
   - Sheet: Select the sheet tab
   - Columns: Map the form fields:
     - Title → `{{ $json.title }}`
     - Location → `{{ $json.location }}`
     - Keyword → `{{ $json.keyword }}`
     - Job Description → `{{ $json.jobDescription }}`
     - Organisation Location → `{{ $json.organisationLocation }}`
     - Seniority → `{{ $json.seniority }}`
3. **Save and activate** your n8n workflow

**No changes needed in your form code** - it will automatically send data to Google Sheets via n8n.

---

## Which Option Should You Use?

- **Option 1 (Google Apps Script)**: Simpler, direct connection, free, but requires Google Apps Script setup
- **Option 2 (n8n)**: More flexible, can add more processing steps, but requires n8n configuration

Both options will work perfectly! Choose based on your preference.

