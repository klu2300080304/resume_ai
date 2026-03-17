import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { AutoAwesome } from "@mui/icons-material";

export default function Navbar() {
  return (
    <AppBar position="static" sx={{
      background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
      boxShadow: "0 4px 20px rgba(99, 102, 241, 0.3)"
    }}>
      <Toolbar sx={{ py: 1 }}>
        <Box sx={{
          display: "flex",
          alignItems: "center",
          flexGrow: 1
        }}>
          <AutoAwesome sx={{ mr: 1, color: "#fbbf24" }} />
          <Typography variant="h6" sx={{
            fontWeight: 700,
            fontSize: "1.25rem"
          }}>
            AI Resume Generator
          </Typography>
        </Box>

        <Button
          color="inherit"
          component={Link}
          to="/"
          sx={{
            mx: 1,
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.1)"
            }
          }}
        >
          Home
        </Button>

        <Button
          color="inherit"
          component={Link}
          to="/builder"
          sx={{
            mx: 1,
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.1)"
            }
          }}
        >
          Build Resume
        </Button>

        <Button
          color="inherit"
          component={Link}
          to="/login"
          sx={{
            mx: 1,
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.1)"
            }
          }}
        >
          Login
        </Button>

        <Button
          variant="outlined"
          component={Link}
          to="/signup"
          sx={{
            mx: 1,
            color: "white",
            borderColor: "rgba(255, 255, 255, 0.3)",
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              borderColor: "white"
            }
          }}
        >
          Sign Up
        </Button>
      </Toolbar>
    </AppBar>
  );
}