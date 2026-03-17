import html2pdf from "html2pdf.js";
import { Button } from "@mui/material";
import { Download } from "@mui/icons-material";

export default function DownloadButton(){
  const download = () => {
    const element = document.getElementById("resume");
    const opt = {
      margin: 1,
      filename: `${element.querySelector('h4')?.textContent || 'resume'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <Button
      variant="contained"
      startIcon={<Download />}
      sx={{
        background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        "&:hover": {
          background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
        },
        px: 4,
        py: 1.5,
        fontSize: "1rem",
        fontWeight: 600
      }}
      onClick={download}
    >
      Download PDF
    </Button>
  );
}