import { Box, Typography, Divider, Chip, Avatar, Grid, Link } from "@mui/material";
import { Email, Phone, LocationOn, Person, LinkedIn, GitHub, Language, Code, EmojiEvents } from "@mui/icons-material";

export default function ResumePreview({resume, template}){
  const getTemplateStyles = () => {
    if (!template) return {};

    switch (template.id) {
      case 1: // Modern
        return {
          background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
          headerBg: template.gradient,
          accentColor: template.color,
          borderRadius: "12px",
          shadow: "0 8px 32px rgba(99, 102, 241, 0.1)",
          sectionBg: "rgba(99, 102, 241, 0.05)"
        };
      case 2: // Professional
        return {
          background: "#ffffff",
          headerBg: "#1f2937",
          accentColor: template.color,
          borderRadius: "4px",
          shadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
          sectionBg: "#f8fafc"
        };
      case 3: // Creative
        return {
          background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
          headerBg: template.gradient,
          accentColor: template.color,
          borderRadius: "16px",
          shadow: "0 8px 32px rgba(220, 38, 38, 0.15)",
          sectionBg: "rgba(220, 38, 38, 0.05)"
        };
      default:
        return {};
    }
  };

  const styles = getTemplateStyles();

  const formatSection = (content) => {
    if (!content) return null;
    return content.split('\n').map((line, index) => (
      <Typography key={index} variant="body1" sx={{
        lineHeight: 1.7,
        color: "#374151",
        mb: line.trim() === '' ? 1 : 0.5,
        fontWeight: line.includes('|') ? 600 : 400,
        pl: line.startsWith('•') ? 2 : 0
      }}>
        {line}
      </Typography>
    ));
  };

  const renderSkills = (skills) => {
    if (!skills) return null;
    return skills.split(',').map((skill, index) => (
      <Chip
        key={index}
        label={skill.trim()}
        sx={{
          m: 0.5,
          backgroundColor: styles.accentColor || "#6366f1",
          color: "white",
          fontWeight: 500,
          "&:hover": {
            backgroundColor: styles.accentColor ? `${styles.accentColor}dd` : "#4f46e5"
          }
        }}
      />
    ));
  };

  return(
    <Box id="resume" sx={{
      background: styles.background || "#ffffff",
      borderRadius: styles.borderRadius || "8px",
      boxShadow: styles.shadow || "0 4px 20px rgba(0, 0, 0, 0.08)",
      p: 4,
      minHeight: "800px",
      border: "1px solid #e5e7eb",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Header Section */}
      <Box sx={{
        background: styles.headerBg || "#6366f1",
        color: "white",
        p: 3,
        mb: 4,
        borderRadius: "8px",
        textAlign: "center"
      }}>
        <Avatar
          src={resume.image || undefined}
          sx={{
            width: 100,
            height: 100,
            mx: "auto",
            mb: 3,
            bgcolor: resume.image ? "transparent" : "rgba(255, 255, 255, 0.2)",
            fontSize: "2.5rem",
            fontWeight: 700
          }}
        >
          {!resume.image && (resume.name ? resume.name.charAt(0).toUpperCase() : <Person />)}
        </Avatar>
        <Typography variant="h4" sx={{
          fontWeight: 700,
          mb: 2
        }}>
          {resume.name || "Your Name"}
        </Typography>

        {/* Contact Information */}
        <Box sx={{
          display: "flex",
          justifyContent: "center",
          gap: 3,
          flexWrap: "wrap",
          mb: 2
        }}>
          {resume.email && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Email fontSize="small" />
              <Typography variant="body2">{resume.email}</Typography>
            </Box>
          )}
          {resume.phone && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Phone fontSize="small" />
              <Typography variant="body2">{resume.phone}</Typography>
            </Box>
          )}
          {resume.location && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <LocationOn fontSize="small" />
              <Typography variant="body2">{resume.location}</Typography>
            </Box>
          )}
        </Box>

        {/* Social Links */}
        <Box sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          flexWrap: "wrap"
        }}>
          {resume.linkedin && (
            <Link href={resume.linkedin} target="_blank" sx={{ color: "white", textDecoration: "none", display: "flex", alignItems: "center", gap: 1 }}>
              <LinkedIn fontSize="small" />
              <Typography variant="body2">LinkedIn</Typography>
            </Link>
          )}
          {resume.github && (
            <Link href={resume.github} target="_blank" sx={{ color: "white", textDecoration: "none", display: "flex", alignItems: "center", gap: 1 }}>
              <GitHub fontSize="small" />
              <Typography variant="body2">GitHub</Typography>
            </Link>
          )}
          {resume.website && (
            <Link href={resume.website} target="_blank" sx={{ color: "white", textDecoration: "none", display: "flex", alignItems: "center", gap: 1 }}>
              <Code fontSize="small" />
              <Typography variant="body2">Website</Typography>
            </Link>
          )}
        </Box>
      </Box>

      {/* Professional Summary */}
      {resume.summary && (
        <Box sx={{ mb: 4, p: 3, backgroundColor: styles.sectionBg, borderRadius: "8px" }}>
          <Typography variant="h6" sx={{
            color: styles.accentColor || "#6366f1",
            fontWeight: 600,
            mb: 2,
            borderBottom: `2px solid ${styles.accentColor || "#6366f1"}`,
            pb: 1
          }}>
            Professional Summary
          </Typography>
          <Typography variant="body1" sx={{
            lineHeight: 1.7,
            color: "#374151"
          }}>
            {resume.summary}
          </Typography>
        </Box>
      )}

      {/* Skills Section */}
      {resume.skills && (
        <Box sx={{ mb: 4, p: 3, backgroundColor: styles.sectionBg, borderRadius: "8px" }}>
          <Typography variant="h6" sx={{
            color: styles.accentColor || "#6366f1",
            fontWeight: 600,
            mb: 2,
            borderBottom: `2px solid ${styles.accentColor || "#6366f1"}`,
            pb: 1
          }}>
            Skills & Technologies
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {renderSkills(resume.skills)}
          </Box>
        </Box>
      )}

      {/* Experience Section */}
      {resume.experience && (
        <Box sx={{ mb: 4, p: 3, backgroundColor: styles.sectionBg, borderRadius: "8px" }}>
          <Typography variant="h6" sx={{
            color: styles.accentColor || "#6366f1",
            fontWeight: 600,
            mb: 2,
            borderBottom: `2px solid ${styles.accentColor || "#6366f1"}`,
            pb: 1
          }}>
            Work Experience
          </Typography>
          {formatSection(resume.experience)}
        </Box>
      )}

      {/* Projects Section */}
      {resume.projects && (
        <Box sx={{ mb: 4, p: 3, backgroundColor: styles.sectionBg, borderRadius: "8px" }}>
          <Typography variant="h6" sx={{
            color: styles.accentColor || "#6366f1",
            fontWeight: 600,
            mb: 2,
            borderBottom: `2px solid ${styles.accentColor || "#6366f1"}`,
            pb: 1,
            display: "flex",
            alignItems: "center",
            gap: 1
          }}>
            <Code />
            Projects
          </Typography>
          {formatSection(resume.projects)}
        </Box>
      )}

      {/* Education Section */}
      {resume.education && (
        <Box sx={{ mb: 4, p: 3, backgroundColor: styles.sectionBg, borderRadius: "8px" }}>
          <Typography variant="h6" sx={{
            color: styles.accentColor || "#6366f1",
            fontWeight: 600,
            mb: 2,
            borderBottom: `2px solid ${styles.accentColor || "#6366f1"}`,
            pb: 1
          }}>
            Education
          </Typography>
          {formatSection(resume.education)}
        </Box>
      )}

      {/* Certifications Section */}
      {resume.certifications && (
        <Box sx={{ mb: 4, p: 3, backgroundColor: styles.sectionBg, borderRadius: "8px" }}>
          <Typography variant="h6" sx={{
            color: styles.accentColor || "#6366f1",
            fontWeight: 600,
            mb: 2,
            borderBottom: `2px solid ${styles.accentColor || "#6366f1"}`,
            pb: 1,
            display: "flex",
            alignItems: "center",
            gap: 1
          }}>
            <EmojiEvents />
            Certifications
          </Typography>
          {formatSection(resume.certifications)}
        </Box>
      )}

      {/* Languages & Awards Grid */}
      <Grid container spacing={4} sx={{ mb: 4 }}>
        {resume.languages && (
          <Grid item xs={12} md={6}>
            <Box sx={{ p: 3, backgroundColor: styles.sectionBg, borderRadius: "8px", height: "100%" }}>
              <Typography variant="h6" sx={{
                color: styles.accentColor || "#6366f1",
                fontWeight: 600,
                mb: 2,
                borderBottom: `2px solid ${styles.accentColor || "#6366f1"}`,
                pb: 1,
                display: "flex",
                alignItems: "center",
                gap: 1
              }}>
                <Language />
                Languages
              </Typography>
              {formatSection(resume.languages)}
            </Box>
          </Grid>
        )}

        {resume.awards && (
          <Grid item xs={12} md={6}>
            <Box sx={{ p: 3, backgroundColor: styles.sectionBg, borderRadius: "8px", height: "100%" }}>
              <Typography variant="h6" sx={{
                color: styles.accentColor || "#6366f1",
                fontWeight: 600,
                mb: 2,
                borderBottom: `2px solid ${styles.accentColor || "#6366f1"}`,
                pb: 1,
                display: "flex",
                alignItems: "center",
                gap: 1
              }}>
                <EmojiEvents />
                Awards & Achievements
              </Typography>
              {formatSection(resume.awards)}
            </Box>
          </Grid>
        )}
      </Grid>

      {/* Interests Section */}
      {resume.interests && (
        <Box sx={{ mb: 4, p: 3, backgroundColor: styles.sectionBg, borderRadius: "8px" }}>
          <Typography variant="h6" sx={{
            color: styles.accentColor || "#6366f1",
            fontWeight: 600,
            mb: 2,
            borderBottom: `2px solid ${styles.accentColor || "#6366f1"}`,
            pb: 1
          }}>
            Interests & Hobbies
          </Typography>
          <Typography variant="body1" sx={{
            lineHeight: 1.7,
            color: "#374151"
          }}>
            {resume.interests}
          </Typography>
        </Box>
      )}

      {/* Template Badge */}
      {template && (
        <Box sx={{
          position: "absolute",
          top: 16,
          right: 16,
          background: template.gradient,
          color: "white",
          px: 2,
          py: 1,
          borderRadius: "20px",
          fontSize: "0.75rem",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: 1
        }}>
          {template.name}
        </Box>
      )}
    </Box>
  );
}