import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Box, Typography, TextField, IconButton } from "@mui/material";
import { useState } from "react";
import { Web, Download, Close } from "@mui/icons-material";

export default function WebsiteGenerator({ resume, template }) {
  const [open, setOpen] = useState(false);
  const [websiteCode, setWebsiteCode] = useState("");

  const generateWebsite = () => {
    const styles = getTemplateStyles();
    const html = generateHTML(styles);
    setWebsiteCode(html);
    setOpen(true);
  };

  const getTemplateStyles = () => {
    if (!template) return {};

    switch (template.id) {
      case 1: // Modern
        return {
          primaryColor: "#6366f1",
          secondaryColor: "#ec4899",
          background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
          headerBg: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
          accentColor: "#6366f1"
        };
      case 2: // Professional
        return {
          primaryColor: "#059669",
          secondaryColor: "#10b981",
          background: "#ffffff",
          headerBg: "#1f2937",
          accentColor: "#059669"
        };
      case 3: // Creative
        return {
          primaryColor: "#dc2626",
          secondaryColor: "#ef4444",
          background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
          headerBg: "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)",
          accentColor: "#dc2626"
        };
      default:
        return {
          primaryColor: "#6366f1",
          secondaryColor: "#ec4899",
          background: "#ffffff",
          headerBg: "#6366f1",
          accentColor: "#6366f1"
        };
    }
  };

  const generateHTML = (styles) => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${resume.name || "Portfolio"} - Personal Website</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', sans-serif;
            line-height: 1.6;
            color: #333;
            background: ${styles.background};
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        /* Header */
        .header {
            background: ${styles.headerBg};
            color: white;
            padding: 60px 0;
            text-align: center;
            position: relative;
            overflow: hidden;
        }

        .header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.1);
        }

        .header-content {
            position: relative;
            z-index: 1;
        }

        .avatar {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 3rem;
            font-weight: bold;
            margin: 0 auto 20px;
            border: 4px solid rgba(255, 255, 255, 0.3);
        }

        .name {
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 10px;
        }

        .title {
            font-size: 1.2rem;
            opacity: 0.9;
            margin-bottom: 20px;
        }

        .contact-info {
            display: flex;
            justify-content: center;
            gap: 30px;
            flex-wrap: wrap;
            margin-bottom: 20px;
        }

        .contact-item {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .social-links {
            display: flex;
            justify-content: center;
            gap: 20px;
        }

        .social-links a {
            color: white;
            text-decoration: none;
            font-size: 1.5rem;
            transition: transform 0.3s ease;
        }

        .social-links a:hover {
            transform: translateY(-3px);
        }

        /* Sections */
        .section {
            padding: 60px 0;
        }

        .section-title {
            font-size: 2rem;
            color: ${styles.accentColor};
            text-align: center;
            margin-bottom: 40px;
            position: relative;
        }

        .section-title::after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 60px;
            height: 3px;
            background: ${styles.accentColor};
            border-radius: 2px;
        }

        .content-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
        }

        .card {
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
        }

        .card-title {
            font-size: 1.3rem;
            color: ${styles.accentColor};
            margin-bottom: 15px;
            font-weight: 600;
        }

        .skills-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }

        .skill-tag {
            background: ${styles.primaryColor};
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 500;
        }

        .experience-item, .project-item, .education-item {
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 1px solid #eee;
        }

        .experience-item:last-child,
        .project-item:last-child,
        .education-item:last-child {
            border-bottom: none;
        }

        .item-title {
            font-weight: 600;
            color: ${styles.accentColor};
            margin-bottom: 5px;
        }

        .item-subtitle {
            color: #666;
            margin-bottom: 10px;
        }

        .item-description {
            line-height: 1.7;
        }

        .bullet-point {
            margin-left: 20px;
            margin-bottom: 5px;
        }

        /* Footer */
        .footer {
            background: #1f2937;
            color: white;
            text-align: center;
            padding: 30px 0;
        }

        /* Responsive */
        @media (max-width: 768px) {
            .name {
                font-size: 2rem;
            }

            .contact-info {
                gap: 15px;
            }

            .section {
                padding: 40px 0;
            }
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header class="header">
        <div class="container">
            <div class="header-content">
                <div class="avatar">
                    ${resume.image ? `<img src="${resume.image}" alt="Profile" style="width:100%;height:100%;border-radius:50%;object-fit:cover;"/>` : (resume.name ? resume.name.charAt(0).toUpperCase() : "P")}
                </div>
                <h1 class="name">${resume.name || "Your Name"}</h1>
                <p class="title">${resume.summary ? resume.summary.split('.')[0] : "Professional Developer"}</p>

                <div class="contact-info">
                    ${resume.email ? `<div class="contact-item"><i class="fas fa-envelope"></i> ${resume.email}</div>` : ''}
                    ${resume.phone ? `<div class="contact-item"><i class="fas fa-phone"></i> ${resume.phone}</div>` : ''}
                    ${resume.location ? `<div class="contact-item"><i class="fas fa-map-marker-alt"></i> ${resume.location}</div>` : ''}
                </div>

                <div class="social-links">
                    ${resume.linkedin ? `<a href="${resume.linkedin}" target="_blank"><i class="fab fa-linkedin"></i></a>` : ''}
                    ${resume.github ? `<a href="${resume.github}" target="_blank"><i class="fab fa-github"></i></a>` : ''}
                    ${resume.website ? `<a href="${resume.website}" target="_blank"><i class="fas fa-globe"></i></a>` : ''}
                </div>
            </div>
        </div>
    </header>

    <main>
        <!-- About Section -->
        ${resume.summary ? `
        <section class="section">
            <div class="container">
                <h2 class="section-title">About Me</h2>
                <div class="content-grid">
                    <div class="card">
                        <p class="item-description">${resume.summary}</p>
                    </div>
                </div>
            </div>
        </section>
        ` : ''}

        <!-- Skills Section -->
        ${resume.skills ? `
        <section class="section">
            <div class="container">
                <h2 class="section-title">Skills & Technologies</h2>
                <div class="content-grid">
                    <div class="card">
                        <div class="skills-grid">
                            ${resume.skills.split(',').map(skill => `<span class="skill-tag">${skill.trim()}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </section>
        ` : ''}

        <!-- Experience Section -->
        ${resume.experience ? `
        <section class="section">
            <div class="container">
                <h2 class="section-title">Work Experience</h2>
                <div class="content-grid">
                    <div class="card">
                        ${resume.experience.split('\\n\\n').map(exp => {
                            const lines = exp.split('\\n');
                            const title = lines[0] || '';
                            const rest = lines.slice(1).join('\\n');
                            return `
                                <div class="experience-item">
                                    <h3 class="item-title">${title}</h3>
                                    <div class="item-description">${rest.replace(/•/g, '<br>•')}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        </section>
        ` : ''}

        <!-- Projects Section -->
        ${resume.projects ? `
        <section class="section">
            <div class="container">
                <h2 class="section-title">Projects</h2>
                <div class="content-grid">
                    <div class="card">
                        ${resume.projects.split('\\n\\n').map(project => {
                            const lines = project.split('\\n');
                            const title = lines[0] || '';
                            const rest = lines.slice(1).join('\\n');
                            return `
                                <div class="project-item">
                                    <h3 class="item-title">${title}</h3>
                                    <div class="item-description">${rest.replace(/•/g, '<br>•')}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        </section>
        ` : ''}

        <!-- Education Section -->
        ${resume.education ? `
        <section class="section">
            <div class="container">
                <h2 class="section-title">Education</h2>
                <div class="content-grid">
                    <div class="card">
                        ${resume.education.split('\\n\\n').map(edu => `
                            <div class="education-item">
                                <h3 class="item-title">${edu.split('\\n')[0] || ''}</h3>
                                <div class="item-description">${edu.split('\\n').slice(1).join('<br>')}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </section>
        ` : ''}

        <!-- Certifications & Languages -->
        ${(resume.certifications || resume.languages) ? `
        <section class="section">
            <div class="container">
                <h2 class="section-title">Certifications & Languages</h2>
                <div class="content-grid">
                    ${resume.certifications ? `
                    <div class="card">
                        <h3 class="card-title">Certifications</h3>
                        ${resume.certifications.split('\\n\\n').map(cert => `
                            <div class="experience-item">
                                <h4 class="item-title">${cert.split('\\n')[0] || ''}</h4>
                                <div class="item-description">${cert.split('\\n').slice(1).join('<br>')}</div>
                            </div>
                        `).join('')}
                    </div>
                    ` : ''}
                    ${resume.languages ? `
                    <div class="card">
                        <h3 class="card-title">Languages</h3>
                        ${resume.languages.split('\\n').map(lang => `<p>${lang}</p>`).join('')}
                    </div>
                    ` : ''}
                </div>
            </div>
        </section>
        ` : ''}
    </main>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <p>&copy; 2024 ${resume.name || "Your Name"}. Built with AI Resume Generator.</p>
        </div>
    </footer>
</body>
</html>`;
  };

  const downloadWebsite = () => {
    const blob = new Blob([websiteCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resume.name || 'portfolio'}-website.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<Web />}
        onClick={generateWebsite}
        sx={{
          background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
          color: "white",
          "&:hover": {
            background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
          },
          mr: 2
        }}
      >
        Generate Website
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <Typography variant="h6">
            Generated Website Code
          </Typography>
          <IconButton onClick={() => setOpen(false)}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Here's your generated HTML website code. You can copy this code and save it as an HTML file, or download it directly.
            </Typography>
            <TextField
              multiline
              fullWidth
              rows={20}
              value={websiteCode}
              InputProps={{
                readOnly: true,
                sx: { fontFamily: 'monospace', fontSize: '0.8rem' }
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
          <Button
            variant="contained"
            startIcon={<Download />}
            onClick={downloadWebsite}
            sx={{
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              "&:hover": {
                background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
              }
            }}
          >
            Download HTML File
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}