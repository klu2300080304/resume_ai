import { TextField, Button, Box, Typography, Grid, Card, CardContent, CircularProgress, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { useState } from "react";
import { Person, Email, Build, Work, School, Phone, LocationOn, AutoAwesome, ExpandMore, Code, EmojiEvents, Language, LinkedIn, GitHub } from "@mui/icons-material";

export default function ResumeForm({setResume}){
  const [form,setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    website: "",
    summary: "",
    skills: "",
    experience: "",
    education: "",
    projects: "",
    certifications: "",
    languages: "",
    awards: "",
    interests: "",
    image: null // base64 data URL or file URL
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e)=>{
    e.preventDefault();
    setLoading(true);

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    setResume(form);
    setLoading(false);
  };

  const basicFields = [
    { name: "name", label: "Full Name", icon: <Person />, required: true },
    { name: "email", label: "Email Address", icon: <Email />, type: "email", required: true },
    { name: "phone", label: "Phone Number", icon: <Phone /> },
    { name: "location", label: "Location", icon: <LocationOn /> },
    { name: "linkedin", label: "LinkedIn Profile", icon: <LinkedIn />, placeholder: "https://linkedin.com/in/yourprofile" },
    { name: "github", label: "GitHub Profile", icon: <GitHub />, placeholder: "https://github.com/yourusername" },
    { name: "website", label: "Personal Website", icon: <Code />, placeholder: "https://yourwebsite.com" }
  ];

  const detailedFields = [
    { name: "summary", label: "Professional Summary", icon: <Person />, multiline: true, rows: 4, placeholder: "Brief overview of your professional background and career goals..." },
    { name: "skills", label: "Skills (comma-separated)", icon: <Build />, multiline: true, rows: 3, placeholder: "JavaScript, React, Node.js, Python, etc." },
    { name: "experience", label: "Work Experience", icon: <Work />, multiline: true, rows: 6, placeholder: "Company Name | Position | Duration\n• Achievement 1\n• Achievement 2\n\nCompany Name | Position | Duration\n• Achievement 1\n• Achievement 2" },
    { name: "education", label: "Education", icon: <School />, multiline: true, rows: 4, placeholder: "University Name | Degree | Year\n• GPA: X.X\n• Relevant Coursework\n\nSchool Name | Degree | Year" },
    { name: "projects", label: "Projects", icon: <Code />, multiline: true, rows: 5, placeholder: "Project Name | Technologies | Link\n• Description of what you built\n• Key features and technologies used\n\nProject Name | Technologies | Link\n• Description..." },
    { name: "certifications", label: "Certifications", icon: <EmojiEvents />, multiline: true, rows: 4, placeholder: "Certification Name | Issuing Organization | Date\n• Description or skills gained\n\nAWS Certified Developer | Amazon Web Services | 2024\n• Cloud computing, serverless architecture" },
    { name: "languages", label: "Languages", icon: <Language />, multiline: true, rows: 3, placeholder: "English | Native\nSpanish | Fluent\nFrench | Intermediate" },
    { name: "awards", label: "Awards & Achievements", icon: <EmojiEvents />, multiline: true, rows: 4, placeholder: "Award Name | Organization | Date\n• Description of achievement\n\nEmployee of the Month | Company Name | 2024\n• Recognized for outstanding performance" },
    { name: "interests", label: "Interests & Hobbies", icon: <Person />, multiline: true, rows: 3, placeholder: "Reading, Traveling, Open Source Contributions, Photography, etc." }
  ];

  return(
    <Card sx={{
      p: 3,
      background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
      border: "1px solid #e5e7eb",
      position: "relative",
      overflow: "hidden",
      maxHeight: "80vh",
      overflowY: "auto"
    }}>
      <Box sx={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "4px",
        background: "linear-gradient(90deg, #6366f1 0%, #ec4899 50%, #6366f1 100%)",
        backgroundSize: "200% 100%",
        animation: "gradientShift 3s ease infinite"
      }} />
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <Typography variant="h5" sx={{
        mb: 3,
        fontWeight: 700,
        color: "#1f2937",
        textAlign: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 1
      }}>
        <AutoAwesome sx={{ color: "#6366f1" }} />
        Complete Your Resume
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        {/* Basic Information */}
        <Accordion defaultExpanded sx={{ mb: 2, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#6366f1" }}>
              📋 Basic Information
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={3}>
              {/* Profile Image Upload */}
              <Grid item xs={12} sx={{ textAlign: "center" }}>
                {form.image && (
                  <Box sx={{ mb: 1 }}>
                    <img
                      src={form.image}
                      alt="Profile"
                      style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover" }}
                    />
                  </Box>
                )}
                <Button variant="contained" component="label" sx={{ mb: 2, px: 4 }}>
                  Upload Photo
                  <input type="file" accept="image/*" hidden onChange={handleImageChange} />
                </Button>
              </Grid>
              {basicFields.map((field) => (
                <Grid item xs={12} sm={field.name === "website" ? 12 : 6} key={field.name}>
                  <TextField
                    label={field.label}
                    name={field.name}
                    type={field.type || "text"}
                    fullWidth
                    required={field.required}
                    placeholder={field.placeholder}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <Box sx={{ mr: 1, color: "#6366f1" }}>
                          {field.icon}
                        </Box>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: "white",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          boxShadow: "0 2px 8px rgba(99, 102, 241, 0.1)"
                        },
                        "&.Mui-focused": {
                          boxShadow: "0 4px 16px rgba(99, 102, 241, 0.2)"
                        }
                      }
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Professional Details */}
        {detailedFields.map((field, index) => (
          <Accordion key={field.name} sx={{ mb: 2, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: "#6366f1", display: "flex", alignItems: "center", gap: 1 }}>
                <Box sx={{ color: "#6366f1" }}>
                  {field.icon}
                </Box>
                {field.label}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <TextField
                name={field.name}
                fullWidth
                multiline={field.multiline}
                rows={field.rows}
                placeholder={field.placeholder}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "white",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: "0 2px 8px rgba(99, 102, 241, 0.1)"
                    },
                    "&.Mui-focused": {
                      boxShadow: "0 4px 16px rgba(99, 102, 241, 0.2)"
                    }
                  }
                }}
              />
            </AccordionDetails>
          </Accordion>
        ))}

        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            sx={{
              px: 6,
              py: 1.5,
              fontSize: "1.1rem",
              background: loading ? "#9ca3af" : "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
              "&:hover": {
                background: loading ? "#9ca3af" : "linear-gradient(135deg, #4f46e5 0%, #db2777 100%)",
              },
              position: "relative"
            }}
          >
            {loading ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1, color: "white" }} />
                AI is Crafting Your Resume...
              </>
            ) : (
              <>
                <AutoAwesome sx={{ mr: 1 }} />
                Generate Resume
              </>
            )}
          </Button>
        </Box>
      </Box>
    </Card>
  );
}