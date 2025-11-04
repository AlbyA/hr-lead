# Recruitment Search Form

A modern, responsive web form for recruitment/AI search workflow with React and standalone HTML versions.

## Files Included

1. **index.html** - Standalone HTML version (ready to use, deployed on Vercel)
2. **RecruitmentForm.jsx** - React component version
3. **RecruitmentForm.css** - Stylesheet for React version (already embedded in HTML)
4. **vercel.json** - Vercel deployment configuration

## Features

- ✅ All fields are required
- ✅ Start button only enabled when all fields are filled
- ✅ Real-time validation with error highlighting
- ✅ Modern, clean UI with smooth animations
- ✅ Fully responsive (desktop and mobile)
- ✅ Logo integration with fallback support
- ✅ Webhook integration ready

## Form Fields

1. **Title** - Single-line input (e.g., "AI Developer", "Machine Learning Engineer")
2. **Location** - Single-line input (e.g., "Dubai", "London")
3. **Keyword** - Single-line input (e.g., "AI", "Machine Learning")
4. **Job Description** - Multi-line textarea
5. **Organisation Location** - Single-line input
6. **Seniority** - Dropdown with options:
   - owner
   - founder
   - c_suite
   - partner
   - vp
   - head
   - director
   - manager
   - senior
   - entry
   - intern

## Usage

### HTML Version (Standalone)

1. Open `index.html` in a web browser
2. The webhook URL is already configured: `https://toobasparkai.app.n8n.cloud/webhook/hr-lead`
3. Ensure the logo files (`Spark AI Logo-B.png` and `Spark AI Logo-W.png`) are in the same directory
4. **For Vercel Deployment**: Just push to your repository - Vercel will automatically serve `index.html`

### React Version

1. Install React if not already installed:
   ```bash
   npm install react react-dom
   ```

2. Import the component:
   ```jsx
   import RecruitmentForm from './RecruitmentForm';
   ```

3. Use in your app:
   ```jsx
   function App() {
     return <RecruitmentForm />;
   }
   ```

4. Update the webhook URL in `RecruitmentForm.jsx` (line ~85):
   ```javascript
   const webhookUrl = 'YOUR_WEBHOOK_URL_HERE';
   ```

5. Ensure the logo files are accessible at the specified paths (adjust paths if needed)

## Webhook Integration

The form sends a POST request to your webhook URL with the following JSON structure:

```json
{
  "title": "AI Developer",
  "location": "Dubai",
  "keyword": "AI",
  "jobDescription": "Detailed job description...",
  "organisationLocation": "Dubai, UAE",
  "seniority": "senior"
}
```

## Customization

### Colors
The form uses a purple gradient theme. To change colors, modify the CSS:
- Background gradient: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- Button gradient: Same as background
- Focus color: `#667eea`
- Error color: `#e53e3e`

### Logo
- Place your logo files in the same directory
- Default: `Spark AI Logo-B.png` (with fallback to `Spark AI Logo-W.png`)
- Adjust logo size in CSS: `.logo { max-height: 80px; }`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- The form validates all fields on submit
- Empty required fields are highlighted in red when validation fails
- The Start button is disabled until all fields are filled
- All inputs have smooth hover and focus animations
- The form is fully accessible with proper labels and ARIA attributes

