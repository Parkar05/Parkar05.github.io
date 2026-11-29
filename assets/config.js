/* =====================================================================
   EDIT THIS FILE ONLY — everything on the site reads from here.
   For each Power BI report paste the "Publish to web" link
   (looks like https://app.powerbi.com/view?r=eyJrIjoi...).
   Leave a link empty ("") and the page shows "Live report coming soon".
   ===================================================================== */
window.PORTFOLIO = {
  name: "Mohammed Ali Parkar",
  role: "Business & Data Analyst · Power BI · SQL · Python",
  location: "Kuwait",
  email: "mohammedaliparkar123@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammedaliparkar/",
  github: "https://github.com/Parkar05",
  cv: "assets/Mohammed_Parkar_CV.pdf",
  openTo: "Open to BI, Data & Business Analyst roles · Kuwait · Saudi Arabia · Qatar · UAE · GCC",

  reports: {
    "b2b-360":                "",   // B2B 360° Management Dashboard
    "lead-tracking":          "",   // Lead Tracking Dashboard
    "mobility-incentive":     "",   // Mobility Incentive Dashboard
    "enterprise-achievement": ""    // Enterprise Achievement Dashboard
  },

  // Profile photo (put the file in assets/, e.g. "assets/photo.jpg")
  photo: "",

  // Certifications shown in About (most relevant first).
  // "link" is optional: paste the credential URL from LinkedIn's "Show credential" button.
  certificates: [
    { name: "Data Scientist",                       issuer: "EdYoda Digital University", date: "Apr 2023", link: "" },
    { name: "Lean Six Sigma White Belt",            issuer: "PwC",                       date: "Mar 2024", link: "" },
    { name: "Python Certificate",                   issuer: "Scaler",                    date: "Oct 2023", link: "" },
    { name: "Python Certification",                 issuer: "EdYoda Digital University", date: "Nov 2022", link: "" },
    { name: "Programming for Everybody (Python)",   issuer: "Coursera",                  date: "Jul 2020", link: "" }
  ],

  // Project card images (put PNG/JPG in assets/thumbs/), e.g. "assets/thumbs/b2b-360.png"
  thumbs: {
    "b2b-360": "", "lead-tracking": "", "mobility-incentive": "", "enterprise-achievement": "", "churn": "assets/churn-preview.png"
  },

  // Walkthrough videos: paste a YouTube (unlisted is fine) or Loom link
  videos: {
    "b2b-360": "", "lead-tracking": "", "mobility-incentive": "", "enterprise-achievement": ""
  },

  // Visitor stats: create a free account at goatcounter.com and paste your code, e.g. "parkar05"
  goatcounter: "parkar05",

  churn: {
    app:  "https://churnradar-telcom.streamlit.app/",           // Streamlit app URL
    repo: "https://github.com/Parkar05/telecom-churn-prediction",
    preview: "assets/churn-preview.png"   // screenshot shown until the visitor clicks "Launch"
  }
};
