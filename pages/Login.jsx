import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Avatar,
  Divider,
  IconButton,
  InputAdornment,
  Alert,
  Link
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Google,
  GitHub,
  LinkedIn,
  AutoAwesome,
  Person
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simple validation
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

    // Simulate successful login
    setLoading(false);
    navigate("/builder");
  };

  const handleSocialLogin = (provider) => {
    // Simulate social login
    console.log(`Logging in with ${provider}`);
  };

  return(
    <Box sx={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      py: 4
    }}>
      {/* Animated Background Elements */}
      <Box sx={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: "hidden",
        zIndex: 0
      }}>
        {/* Floating Circles */}
        {[...Array(6)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: Math.random() * 200 + 50,
              height: Math.random() * 200 + 50,
              borderRadius: "50%",
              background: `rgba(255, 255, 255, ${Math.random() * 0.1 + 0.05})`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
            }}
          />
        ))}

        {/* Geometric Shapes */}
        <Box sx={{
          position: "absolute",
          top: "10%",
          right: "10%",
          width: 100,
          height: 100,
          background: "rgba(255, 255, 255, 0.1)",
          transform: "rotate(45deg)",
          animation: "rotate 20s linear infinite"
        }} />
        <Box sx={{
          position: "absolute",
          bottom: "20%",
          left: "15%",
          width: 80,
          height: 80,
          background: "rgba(255, 255, 255, 0.08)",
          borderRadius: "50% 0 50% 50%",
          animation: "pulse 4s ease-in-out infinite"
        }} />
      </Box>

      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        <Paper elevation={24} sx={{
          p: 4,
          borderRadius: 4,
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          position: "relative",
          overflow: "hidden"
        }}>
          {/* Header */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Avatar sx={{
              width: 80,
              height: 80,
              mx: "auto",
              mb: 2,
              background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
              boxShadow: "0 8px 32px rgba(99, 102, 241, 0.3)"
            }}>
              <AutoAwesome sx={{ fontSize: 40, color: "white" }} />
            </Avatar>
            <Typography variant="h4" sx={{
              fontWeight: 700,
              background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              mb: 1
            }}>
              Welcome Back
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Sign in to your AI Resume Generator account
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          {/* Login Form */}
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Email Address"
              name="email"
              type="email"
              fullWidth
              required
              value={formData.email}
              onChange={handleChange}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 4px 12px rgba(99, 102, 241, 0.15)"
                  },
                  "&.Mui-focused": {
                    boxShadow: "0 4px 16px rgba(99, 102, 241, 0.2)"
                  }
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: "#6366f1" }} />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              fullWidth
              required
              value={formData.password}
              onChange={handleChange}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 4px 12px rgba(99, 102, 241, 0.15)"
                  },
                  "&.Mui-focused": {
                    boxShadow: "0 4px 16px rgba(99, 102, 241, 0.2)"
                  }
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: "#6366f1" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                py: 1.5,
                fontSize: "1.1rem",
                fontWeight: 600,
                borderRadius: 2,
                background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
                boxShadow: "0 4px 16px rgba(99, 102, 241, 0.3)",
                "&:hover": {
                  background: "linear-gradient(135deg, #4f46e5 0%, #db2777 100%)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 24px rgba(99, 102, 241, 0.4)"
                },
                "&:disabled": {
                  background: "#9ca3af",
                  transform: "none"
                },
                transition: "all 0.3s ease"
              }}
            >
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </Box>

          {/* Social Login */}
          <Box sx={{ my: 4 }}>
            <Divider sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Or continue with
              </Typography>
            </Divider>

            <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
              <IconButton
                onClick={() => handleSocialLogin("Google")}
                sx={{
                  border: "1px solid #e5e7eb",
                  borderRadius: 2,
                  p: 1.5,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#f3f4f6",
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)"
                  }
                }}
              >
                <Google sx={{ color: "#db4437" }} />
              </IconButton>

              <IconButton
                onClick={() => handleSocialLogin("GitHub")}
                sx={{
                  border: "1px solid #e5e7eb",
                  borderRadius: 2,
                  p: 1.5,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#f3f4f6",
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)"
                  }
                }}
              >
                <GitHub sx={{ color: "#333" }} />
              </IconButton>

              <IconButton
                onClick={() => handleSocialLogin("LinkedIn")}
                sx={{
                  border: "1px solid #e5e7eb",
                  borderRadius: 2,
                  p: 1.5,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#f3f4f6",
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)"
                  }
                }}
              >
                <LinkedIn sx={{ color: "#0077b5" }} />
              </IconButton>
            </Box>
          </Box>

          {/* Footer Links */}
          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Don't have an account?{" "}
              <Link
                component="button"
                onClick={() => navigate("/signup")}
                sx={{
                  color: "#6366f1",
                  textDecoration: "none",
                  fontWeight: 600,
                  "&:hover": {
                    textDecoration: "underline"
                  }
                }}
              >
                Sign up here
              </Link>
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              <Link
                href="#"
                sx={{
                  color: "#6366f1",
                  textDecoration: "none",
                  "&:hover": {
                    textDecoration: "underline"
                  }
                }}
              >
                Forgot your password?
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>

      {/* CSS Animations */}
      <style>
        {`
          @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }

          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.1; }
            50% { transform: scale(1.1); opacity: 0.2; }
          }
        `}
      </style>
    </Box>
  );
}