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
  Link,
  Checkbox,
  FormControlLabel
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  Google,
  GitHub,
  LinkedIn,
  AutoAwesome,
  CheckCircle
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function Signup(){
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);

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

    // Validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (!agreeToTerms) {
      setError("Please agree to the terms and conditions");
      setLoading(false);
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate successful signup
    setLoading(false);
    navigate("/builder");
  };

  const handleSocialSignup = (provider) => {
    console.log(`Signing up with ${provider}`);
  };

  const passwordStrength = (password) => {
    if (password.length === 0) return "";
    if (password.length < 6) return "Weak";
    if (password.length < 10) return "Medium";
    return "Strong";
  };

  const getPasswordStrengthColor = (strength) => {
    switch (strength) {
      case "Weak": return "#ef4444";
      case "Medium": return "#f59e0b";
      case "Strong": return "#10b981";
      default: return "#6b7280";
    }
  };

  return(
    <Box sx={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)",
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
        {/* Floating Geometric Shapes */}
        {[...Array(8)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: Math.random() * 150 + 30,
              height: Math.random() * 150 + 30,
              background: `rgba(255, 255, 255, ${Math.random() * 0.08 + 0.03})`,
              borderRadius: Math.random() > 0.5 ? "50%" : "0",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 15 + 8}s ease-in-out infinite`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          />
        ))}

        {/* Animated Lines */}
        <Box sx={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: 200,
          height: 2,
          background: "rgba(255, 255, 255, 0.2)",
          animation: "slideRight 8s ease-in-out infinite"
        }} />
        <Box sx={{
          position: "absolute",
          bottom: "30%",
          right: "15%",
          width: 150,
          height: 2,
          background: "rgba(255, 255, 255, 0.15)",
          animation: "slideLeft 6s ease-in-out infinite"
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
              background: "linear-gradient(135deg, #f5576c 0%, #4facfe 100%)",
              boxShadow: "0 8px 32px rgba(245, 87, 108, 0.3)"
            }}>
              <AutoAwesome sx={{ fontSize: 40, color: "white" }} />
            </Avatar>
            <Typography variant="h4" sx={{
              fontWeight: 700,
              background: "linear-gradient(135deg, #f5576c 0%, #4facfe 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              mb: 1
            }}>
              Join Us Today
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Create your account and start building amazing resumes
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          {/* Signup Form */}
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Full Name"
              name="name"
              fullWidth
              required
              value={formData.name}
              onChange={handleChange}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 4px 12px rgba(245, 87, 108, 0.15)"
                  },
                  "&.Mui-focused": {
                    boxShadow: "0 4px 16px rgba(245, 87, 108, 0.2)"
                  }
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person sx={{ color: "#f5576c" }} />
                  </InputAdornment>
                ),
              }}
            />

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
                    boxShadow: "0 4px 12px rgba(245, 87, 108, 0.15)"
                  },
                  "&.Mui-focused": {
                    boxShadow: "0 4px 16px rgba(245, 87, 108, 0.2)"
                  }
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: "#f5576c" }} />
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
                mb: 1,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 4px 12px rgba(245, 87, 108, 0.15)"
                  },
                  "&.Mui-focused": {
                    boxShadow: "0 4px 16px rgba(245, 87, 108, 0.2)"
                  }
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: "#f5576c" }} />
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

            {/* Password Strength Indicator */}
            {formData.password && (
              <Box sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Password strength:
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: getPasswordStrengthColor(passwordStrength(formData.password)),
                    fontWeight: 600
                  }}
                >
                  {passwordStrength(formData.password)}
                </Typography>
                {passwordStrength(formData.password) === "Strong" && (
                  <CheckCircle sx={{ color: "#10b981", fontSize: 16 }} />
                )}
              </Box>
            )}

            <TextField
              label="Confirm Password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              fullWidth
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 4px 12px rgba(245, 87, 108, 0.15)"
                  },
                  "&.Mui-focused": {
                    boxShadow: "0 4px 16px rgba(245, 87, 108, 0.2)"
                  }
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: "#f5576c" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Terms and Conditions */}
            <FormControlLabel
              control={
                <Checkbox
                  checked={agreeToTerms}
                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                  sx={{
                    color: "#f5576c",
                    "&.Mui-checked": {
                      color: "#f5576c"
                    }
                  }}
                />
              }
              label={
                <Typography variant="body2">
                  I agree to the{" "}
                  <Link href="#" sx={{ color: "#f5576c", textDecoration: "none" }}>
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="#" sx={{ color: "#f5576c", textDecoration: "none" }}>
                    Privacy Policy
                  </Link>
                </Typography>
              }
              sx={{ mb: 3 }}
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
                background: "linear-gradient(135deg, #f5576c 0%, #4facfe 100%)",
                boxShadow: "0 4px 16px rgba(245, 87, 108, 0.3)",
                "&:hover": {
                  background: "linear-gradient(135deg, #e11d48 0%, #3b82f6 100%)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 24px rgba(245, 87, 108, 0.4)"
                },
                "&:disabled": {
                  background: "#9ca3af",
                  transform: "none"
                },
                transition: "all 0.3s ease"
              }}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </Box>

          {/* Social Signup */}
          <Box sx={{ my: 4 }}>
            <Divider sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Or sign up with
              </Typography>
            </Divider>

            <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
              <IconButton
                onClick={() => handleSocialSignup("Google")}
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
                onClick={() => handleSocialSignup("GitHub")}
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
                onClick={() => handleSocialSignup("LinkedIn")}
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
              Already have an account?{" "}
              <Link
                component="button"
                onClick={() => navigate("/login")}
                sx={{
                  color: "#f5576c",
                  textDecoration: "none",
                  fontWeight: 600,
                  "&:hover": {
                    textDecoration: "underline"
                  }
                }}
              >
                Sign in here
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>

      {/* CSS Animations */}
      <style>
        {`
          @keyframes slideRight {
            0% { transform: translateX(-100%); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateX(100vw); opacity: 0; }
          }

          @keyframes slideLeft {
            0% { transform: translateX(100%); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateX(-100vw); opacity: 0; }
          }
        `}
      </style>
    </Box>
  );
}