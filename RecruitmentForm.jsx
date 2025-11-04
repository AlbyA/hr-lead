import React, { useState, useEffect } from 'react';
import './RecruitmentForm.css';

const RecruitmentForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    keyword: '',
    jobDescription: '',
    organisationLocation: '',
    seniority: ''
  });

  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Google Sheet link - always shown in output
  const googleSheetLink = 'https://docs.google.com/spreadsheets/d/1QpO7oF1OCHwuYGUXxn5V_VzD7qekDzytmZHg1ehiKQg/edit?usp=drive_link';

  const seniorityOptions = [
    'owner',
    'founder',
    'c_suite',
    'partner',
    'vp',
    'head',
    'director',
    'manager',
    'senior',
    'entry',
    'intern'
  ];

  // Validate form whenever formData changes
  useEffect(() => {
    const isValid = 
      formData.title.trim() !== '' &&
      formData.location.trim() !== '' &&
      formData.keyword.trim() !== '' &&
      formData.jobDescription.trim() !== '' &&
      formData.organisationLocation.trim() !== '' &&
      formData.seniority !== '';
    
    setIsFormValid(isValid);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.keyword.trim()) newErrors.keyword = 'Keyword is required';
    if (!formData.jobDescription.trim()) newErrors.jobDescription = 'Job Description is required';
    if (!formData.organisationLocation.trim()) newErrors.organisationLocation = 'Organisation Location is required';
    if (!formData.seniority) newErrors.seniority = 'Seniority is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      // Replace with your webhook URL
      const webhookUrl = 'https://toobasparkai.app.n8n.cloud/webhook/hr-lead';
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setShowSuccess(true);
        // Reset form
        setFormData({
          title: '',
          location: '',
          keyword: '',
          jobDescription: '',
          organisationLocation: '',
          seniority: ''
        });
        setErrors({});
      } else {
        const errorText = await response.text();
        console.error('Server error:', response.status, errorText);
        alert(`Error submitting form (Status: ${response.status}). Please check the console for details or try again.`);
      }
    } catch (error) {
      console.error('Network error:', error);
      alert(`Network error: ${error.message}. Please check your internet connection and try again.`);
    }
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <div className="logo-container">
          <img 
            src="./Spark AI Logo-B.png" 
            alt="Spark AI Logo" 
            className="logo"
            onError={(e) => {
              // Fallback to white logo if black doesn't load
              e.target.src = './Spark AI Logo-W.png';
            }}
          />
        </div>

        <form onSubmit={handleSubmit} className="recruitment-form">
          <h1 className="form-title">Recruitment Search Form</h1>
          <p className="form-subtitle">Fill in all fields to begin your AI-powered search</p>

          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Title <span className="required">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`form-input ${errors.title ? 'error' : ''}`}
              placeholder="e.g., AI Developer, Machine Learning Engineer"
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="location" className="form-label">
              Location <span className="required">*</span>
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={`form-input ${errors.location ? 'error' : ''}`}
              placeholder="e.g., Dubai, London"
            />
            {errors.location && <span className="error-message">{errors.location}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="keyword" className="form-label">
              Keyword <span className="required">*</span>
            </label>
            <input
              type="text"
              id="keyword"
              name="keyword"
              value={formData.keyword}
              onChange={handleChange}
              className={`form-input ${errors.keyword ? 'error' : ''}`}
              placeholder="e.g., AI, Machine Learning"
            />
            {errors.keyword && <span className="error-message">{errors.keyword}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="jobDescription" className="form-label">
              Job Description <span className="required">*</span>
            </label>
            <textarea
              id="jobDescription"
              name="jobDescription"
              value={formData.jobDescription}
              onChange={handleChange}
              className={`form-input form-textarea ${errors.jobDescription ? 'error' : ''}`}
              placeholder="Enter the detailed description of the role..."
              rows="5"
            />
            {errors.jobDescription && <span className="error-message">{errors.jobDescription}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="organisationLocation" className="form-label">
              Organisation Location <span className="required">*</span>
            </label>
            <input
              type="text"
              id="organisationLocation"
              name="organisationLocation"
              value={formData.organisationLocation}
              onChange={handleChange}
              className={`form-input ${errors.organisationLocation ? 'error' : ''}`}
              placeholder="Enter organisation location"
            />
            {errors.organisationLocation && <span className="error-message">{errors.organisationLocation}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="seniority" className="form-label">
              Seniority <span className="required">*</span>
            </label>
            <select
              id="seniority"
              name="seniority"
              value={formData.seniority}
              onChange={handleChange}
              className={`form-input form-select ${errors.seniority ? 'error' : ''}`}
            >
              <option value="">Select seniority level</option>
              {seniorityOptions.map(option => (
                <option key={option} value={option}>
                  {option.charAt(0).toUpperCase() + option.slice(1).replace('_', ' ')}
                </option>
              ))}
            </select>
            {errors.seniority && <span className="error-message">{errors.seniority}</span>}
          </div>

          <button
            type="submit"
            className={`submit-button ${!isFormValid ? 'disabled' : ''}`}
            disabled={!isFormValid}
          >
            Start
          </button>
        </form>

        {showSuccess && (
          <div className="success-message">
            <h2 className="success-title">✅ Form Submitted Successfully!</h2>
            <div className="sheet-link-container">
              <p className="sheet-link-label">View your data in Google Sheets:</p>
              <a 
                href={googleSheetLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="sheet-link"
              >
                {googleSheetLink}
              </a>
            </div>
            <button 
              onClick={() => {
                setShowSuccess(false);
              }}
              className="close-button"
            >
              Submit Another
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruitmentForm;

