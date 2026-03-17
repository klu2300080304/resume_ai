import { useState } from "react";
import { Grid, Container, Typography, Box, Paper } from "@mui/material";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import TemplateSelector from "../components/TemplateSelector";
import DownloadButton from "../components/DownloadButton";
import WebsiteGenerator from "../components/WebsiteGenerator";

export default function Builder(){
  const [resume,setResume] = useState({});
  const [template,setTemplate] = useState(null);

  return(
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{
        textAlign: "center",
        mb: 4,
        fontWeight: 700,
        background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text"
      }}>
        Build Your Professional Resume
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} lg={5}>
          <Box sx={{ position: "sticky", top: 20 }}>
            <ResumeForm setResume={setResume}/>
            <TemplateSelector setTemplate={setTemplate}/>
          </Box>
        </Grid>

        <Grid item xs={12} lg={7}>
          <Paper sx={{
            p: 3,
            background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
            border: "1px solid #e2e8f0"
          }}>
            <Typography variant="h6" sx={{
              mb: 3,
              fontWeight: 600,
              color: "#374151",
              textAlign: "center"
            }}>
              Resume Preview
            </Typography>
            <ResumePreview resume={resume} template={template}/>
            <Box sx={{ textAlign: "center", mt: 3, display: "flex", justifyContent: "center", gap: 2 }}>
              <DownloadButton />
              <WebsiteGenerator resume={resume} template={template} />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}