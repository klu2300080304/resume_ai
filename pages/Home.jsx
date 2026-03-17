import { Container, Typography, Button, Box, Grid, Card, CardContent } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Work, AutoAwesome, Download, Code } from "@mui/icons-material";

export default function Home(){
  const navigate = useNavigate();

  const features = [
    {
      icon: <AutoAwesome sx={{ fontSize: 40, color: "#6366f1" }} />,
      title: "AI-Powered Creation",
      description: "Leverage advanced AI to create professional resumes tailored to your needs with intelligent suggestions."
    },
    {
      icon: <Work sx={{ fontSize: 40, color: "#ec4899" }} />,
      title: "Multiple Templates",
      description: "Choose from various modern and professional resume templates with customizable designs."
    },
    {
      icon: <Download sx={{ fontSize: 40, color: "#10b981" }} />,
      title: "Export Options",
      description: "Download your resume as PDF or generate a complete personal website from your resume data."
    },
    {
      icon: <Code sx={{ fontSize: 40, color: "#f59e0b" }} />,
      title: "Comprehensive Sections",
      description: "Include projects, certifications, awards, languages, and all professional details in your resume."
    }
  ];

  return(
    <Box sx={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      pt: 8
    }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box sx={{
          textAlign: "center",
          py: 8,
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.3)",
            borderRadius: "20px",
            zIndex: 1
          }
        }}>
          <Box sx={{ position: "relative", zIndex: 2, color: "white" }}>
            <Typography variant="h3" sx={{
              mb: 3,
              fontSize: { xs: "2.5rem", md: "3.5rem" },
              fontWeight: 800,
              textShadow: "0 4px 20px rgba(0, 0, 0, 0.5), 0 2px 10px rgba(0, 0, 0, 0.3)",
              background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #ffffff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))"
            }}>
              Create Stunning Resumes with AI
            </Typography>
            <Typography variant="h6" sx={{
              mb: 4,
              opacity: 0.95,
              fontSize: { xs: "1.1rem", md: "1.25rem" },
              maxWidth: 600,
              mx: "auto",
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
              fontWeight: 500
            }}>
              Transform your career story into a professional resume in minutes using our intelligent AI assistant.
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                px: 4,
                py: 2,
                fontSize: "1.1rem",
                background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                color: "#667eea",
                fontWeight: 700,
                textTransform: "none",
                borderRadius: "50px",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
                "&:hover": {
                  background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
                  transform: "translateY(-3px)",
                  boxShadow: "0 12px 40px rgba(0, 0, 0, 0.3)"
                }
              }}
              onClick={()=>navigate("/builder")}
            >
              Start Building Now
            </Button>
          </Box>
        </Box>

        {/* Features Section */}
        <Box sx={{ py: 8 }}>
          <Typography variant="h4" sx={{
            textAlign: "center",
            mb: 6,
            color: "white",
            fontWeight: 700
          }}>
            Why Choose Our AI Resume Generator?
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={6} lg={3} key={index}>
                <Card sx={{
                  height: "100%",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
                  }
                }}>
                  <CardContent sx={{
                    textAlign: "center",
                    p: 4
                  }}>
                    <Box sx={{ mb: 2 }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" sx={{
                      mb: 2,
                      fontWeight: 600,
                      color: "#1f2937"
                    }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body1" sx={{
                      color: "#6b7280",
                      lineHeight: 1.6
                    }}>
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}