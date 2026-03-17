import { Card, CardContent, Typography, Box } from "@mui/material";
import { Palette } from "@mui/icons-material";
import templates from "../data/templates";

export default function TemplateSelector({setTemplate}){
  return(
    <Box sx={{ mt: 4 }}>
      <Typography variant="h6" sx={{
        mb: 3,
        fontWeight: 600,
        color: "#374151",
        display: "flex",
        alignItems: "center",
        gap: 1
      }}>
        <Palette />
        Choose Your Template
      </Typography>

      <Box sx={{
        display: "flex",
        gap: 3,
        flexWrap: "wrap",
        justifyContent: "center"
      }}>
        {templates.map((template)=>(
          <Card
            key={template.id}
            sx={{
              width: 200,
              height: 140,
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              background: template.gradient,
              color: "white",
              "&:hover": {
                transform: "scale(1.05)",
                "& .template-overlay": {
                  opacity: 1
                }
              }
            }}
            onClick={()=>setTemplate(template)}
          >
            <Box sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0, 0, 0, 0.3)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              p: 2,
              transition: "opacity 0.3s ease"
            }}>
              <Typography variant="h6" sx={{
                fontWeight: 700,
                mb: 1,
                textAlign: "center"
              }}>
                {template.name}
              </Typography>
              <Typography variant="body2" sx={{
                textAlign: "center",
                opacity: 0.9,
                fontSize: "0.85rem"
              }}>
                {template.description}
              </Typography>
            </Box>
          </Card>
        ))}
      </Box>
    </Box>
  );
}