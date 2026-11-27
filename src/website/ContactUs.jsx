import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

import {
  Box,
  Container,
  Typography,
  Paper,
  Stack,
  TextField,
  Button,
  IconButton,
  Alert,
  InputAdornment,
  CircularProgress,
} from "@mui/material";

import {
  Email,
  Phone,
  LocationOn,
  Person,
  Send,
  Message,
  Lock,
} from "@mui/icons-material";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  const headingRef = useRef(null);
  const isInView = useInView(headingRef, { once: true });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Form Input Change
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Demo submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setSubmitStatus("success");
    setIsSubmitting(false);

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitStatus(null);
    }, 5000);
  };

  // Contact Information
  const contactInfo = [
    {
      icon: Email,
      label: "Email",
      value: "awsfusion.cloud@gmail.com",
      href: "mailto:awsfusion.cloud@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 7030043937",
      href: "tel:+917030043937",
    },
    {
      icon: LocationOn,
      label: "Location",
      value: "Pune, Maharashtra, India",
      href: "https://www.google.com/maps/search/?api=1&query=Pune%2C+Maharashtra%2C+India",
    },
  ];

  // Social Media
  const socialLinks = [
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/company/awsfusion/home/?viewAsMember=true",
      name: "LinkedIn",
      color: "#0A66C2",
    },
    {
      icon: FaGithub,
      href: "https://github.com/omkeo",
      name: "GitHub",
      color: "#333333",
    },
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/awsfusion?bqrl=MTNzN2MzdzJyazR0eA%3D%3D&utm_source=qr",
      name: "Instagram",
      color: "#E4405F",
    },
    {
      icon: FaWhatsapp,
      href: "https://web.whatsapp.com/send?phone=917030043937",
      name: "WhatsApp",
      color: "#25D366",
    },
  ];

  return (
    <Box
      component="section"
      id="contact"
      sx={{
        py: { xs: 5, sm: 7, md: 10 },
        backgroundColor: "#f8fafc",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        {/* Section Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <Box
            textAlign="center"
            sx={{
              mb: { xs: 5, md: 7 },
              px: { xs: 1, sm: 2 },
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontSize: {
                  xs: "30px",
                  sm: "38px",
                  md: "45px",
                },
                fontWeight: 800,
                color: "#111827",
                mb: 2,
                mt: { xs: 2, md: 3 },
              }}
            >
              Get in Touch
            </Typography>

            <Box
              sx={{
                width: 90,
                height: 4,
                mx: "auto",
                mb: 3,
                borderRadius: 5,
                background:
                  "linear-gradient(to right, #3b82f6, #9333ea)",
              }}
            />

            <Typography
              sx={{
                fontSize: { xs: "15px", md: "18px" },
                color: "#64748b",
                maxWidth: 750,
                mx: "auto",
                lineHeight: 1.7,
                px: { xs: 1, sm: 2 },
              }}
            >
              Ready to start your cloud journey? Contact us today
              for personalized training solutions.
            </Typography>
          </Box>
        </motion.div>

        {/* Main Content */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(0, 1fr) minmax(0, 1fr)",
            },
            gap: { xs: 3, md: 4 },
            alignItems: "stretch",
          }}
        >
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{ height: "100%" }}
          >
            <Paper
              elevation={3}
              sx={{
                p: { xs: 2.5, sm: 3, md: 3.5 },
                borderRadius: 4,
                height: "100%",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "#111827",
                  mb: 3,
                  fontSize: { xs: "20px", md: "23px" },
                }}
              >
                Contact Information
              </Typography>

              {/* Contact Details */}
              <Stack spacing={2}>
                {contactInfo.map((info) => {
                  const Icon = info.icon;

                  return (
                    <Box
                      key={info.label}
                      component={motion.a}
                      href={info.href}
                      target={
                        info.label === "Location" ? "_blank" : undefined
                      }
                      rel={
                        info.label === "Location"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      whileHover={{ x: 4 }}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "48px minmax(0, 1fr)",
                        alignItems: "center",
                        gap: { xs: 1.5, sm: 2 },
                        p: { xs: 1.2, sm: 1.5 },
                        borderRadius: 3,
                        textDecoration: "none",
                        color: "inherit",
                        transition: "background-color 0.3s",
                        "&:hover": {
                          backgroundColor: "#f8fafc",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2.5,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background:
                            "linear-gradient(to right, #3b82f6, #9333ea)",
                          color: "#fff",
                          flexShrink: 0,
                        }}
                      >
                        <Icon />
                      </Box>

                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: "#64748b",
                            mb: 0.4,
                            fontSize: "13px",
                          }}
                        >
                          {info.label}
                        </Typography>

                        <Typography
                          sx={{
                            fontWeight: 600,
                            color: "#111827",
                            fontSize: {
                              xs: "13px",
                              sm: "14px",
                              md: "14px",
                            },
                            lineHeight: 1.5,
                            overflowWrap: "anywhere",
                          }}
                        >
                          {info.value}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Stack>

              {/* Social Media */}
              <Box
                sx={{
                  mt: 3,
                  pt: 3,
                  borderTop: "1px solid #e5e7eb",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                    color: "#111827",
                  }}
                >
                  Follow Us
                </Typography>

              <Stack
  direction="row"
  spacing={{ xs: 1.5, sm: 2 }}
  flexWrap="wrap"
  useFlexGap
  sx={{
    pl: { xs: 5, sm: 10, md: 18 },
  }}
>
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <motion.div
                        key={social.name}
                        whileHover={{ scale: 1.12, y: -3 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <IconButton
                          component="a"
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.name}
                          title={social.name}
                          sx={{
                            width: 43,
                            height: 43,
                            backgroundColor: "#f1f5f9",
                            color: "#64748b",
                            "&:hover": {
                              backgroundColor: "#e2e8f0",
                              color: social.color,
                            },
                          }}
                        >
                          <Icon size={19} />
                        </IconButton>
                      </motion.div>
                    );
                  })}
                </Stack>
              </Box>

              {/* Google Map */}
              <Box sx={{ mt: 3 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: "#111827",
                    mb: 2,
                  }}
                >
                  Our Location
                </Typography>

                <Box
                  sx={{
                    width: "100%",
                    height: { xs: 190, sm: 220, md: 230 },
                    borderRadius: 3,
                    overflow: "hidden",
                    boxShadow: 2,
                  }}
                >
                  <iframe
                    src="https://www.google.com/maps?q=Pune,Maharashtra,India&output=embed"
                    width="100%"
                    height="100%"
                    style={{
                      border: 0,
                      display: "block",
                    }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="AWS Fusion Location - Pune"
                  />
                </Box>

                <Typography
                  textAlign="center"
                  color="#64748b"
                  variant="body2"
                  mt={1.5}
                >
                  Pune, Maharashtra, India
                </Typography>
              </Box>
            </Paper>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{
              height: "fit-content",
              alignSelf: "start",
            }}
          >
            <Paper
              elevation={3}
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 4,
                height: "auto",
                boxSizing: "border-box",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "#111827",
                  mb: 3,
                  fontSize: { xs: "20px", md: "23px" },
                }}
              >
                Send us a Message
              </Typography>

              {/* Success Message */}
              {submitStatus === "success" && (
                <Alert severity="success" sx={{ mb: 2 }}>
                  Message sent successfully! We'll get back to you soon.
                </Alert>
              )}

              {/* Contact Form */}
              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={{ xs: 2, md: 2.2 }}>
                  {/* Full Name */}
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />

                  {/* Email */}
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />

                  {/* Message */}
                  <TextField
                    fullWidth
                    label="Message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your requirements..."
                    multiline
                    rows={4}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment
                          position="start"
                          sx={{
                            alignSelf: "flex-start",
                            mt: 1.5,
                          }}
                        >
                          <Message color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={isSubmitting}
                    startIcon={
                      isSubmitting ? (
                        <CircularProgress size={20} color="inherit" />
                      ) : (
                        <Send />
                      )
                    }
                    sx={{
                      py: 1.5,
                      borderRadius: 3,
                      fontSize: 16,
                      fontWeight: 700,
                      textTransform: "none",
                      background:
                        "linear-gradient(to right, #2563eb, #9333ea)",
                      "&:hover": {
                        background:
                          "linear-gradient(to right, #1d4ed8, #7e22ce)",
                        boxShadow: 4,
                      },
                    }}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>

                  {/* Privacy and Response Time Note */}
                  <Stack
                    direction="row"
                    spacing={0.8}
                    alignItems="center"
                    justifyContent="center"
                    sx={{
                      pt: 0.5,
                      flexWrap: "wrap",
                    }}
                  >
                    <Lock
                      sx={{
                        fontSize: 15,
                        color: "#64748b",
                      }}
                    />

                    <Typography
                      variant="caption"
                      sx={{
                        color: "#64748b",
                        fontSize: { xs: "11px", sm: "12px" },
                        textAlign: "center",
                      }}
                    >
                      Your details are secure. We'll get back to you within
                      24–48 hours.
                    </Typography>
                  </Stack>



                  {/* Why Choose AWS Fusion */}
<Box
  sx={{
    mt: 2,
    pt: 2,
    borderTop: "1px solid #e5e7eb",
  }}
>
  <Typography
    sx={{
      fontSize: "15px",
      fontWeight: 700,
      color: "#111827",
      textAlign: "center",
      mb: 2,
    }}
  >
    Why Choose AWS Fusion?
  </Typography>

  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
      gap: 1.2,
    }}
  >
    {[
      {
        icon: "☁️",
        title: "Industry-Focused",
        subtitle: "Practical Training",
      },
      {
        icon: "🎯",
        title: "Hands-on",
        subtitle: "Learning",
      },
      {
        icon: "🚀",
        title: "Career",
        subtitle: "Growth Support",
      },
    ].map((item) => (
      <Box
        key={item.title}
        sx={{
          textAlign: "center",
          p: { xs: 1, sm: 1.5 },
          borderRadius: 2.5,
          backgroundColor: "#f8fafc",
          border: "1px solid #e2e8f0",
        }}
      >
        <Typography sx={{ fontSize: 23, mb: 0.5 }}>
          {item.icon}
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "10px", sm: "12px" },
            fontWeight: 700,
            color: "#1e293b",
          }}
        >
          {item.title}
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "9px", sm: "11px" },
            color: "#64748b",
          }}
        >
          {item.subtitle}
        </Typography>
      </Box>
    ))}
  </Box>
</Box>
{/* Let's Build Your Future Together */}
<Box
  sx={{
    mt: 2,
    p: { xs: 2, sm: 2.5 },
    borderRadius: 3,
    textAlign: "center",
    background:
      "linear-gradient(135deg, #eff6ff 0%, #f3e8ff 100%)",
    border: "1px solid #e0e7ff",
  }}
>
  <Typography
    sx={{
      fontSize: 28,
      mb: 0.5,
    }}
  >
    ☁️
  </Typography>

  <Typography
    sx={{
      fontSize: { xs: "15px", sm: "17px" },
      fontWeight: 800,
      color: "#1e293b",
      mb: 0.8,
    }}
  >
    Let's Build Your Future Together!
  </Typography>

  <Typography
    sx={{
      fontSize: { xs: "12px", sm: "13px" },
      color: "#64748b",
      lineHeight: 1.6,
      mb: 1.5,
    }}
  >
    Take the next step towards your cloud career with AWS Fusion.
  </Typography>

  <Button
    component="a"
    href="/services"
    variant="contained"
    size="small"
    sx={{
      px: 3,
      py: 0.8,
      borderRadius: 2,
      textTransform: "none",
      fontWeight: 700,
      background: "linear-gradient(to right, #2563eb, #9333ea)",
      "&:hover": {
        background: "linear-gradient(to right, #1d4ed8, #7e22ce)",
      },
    }}
  >
    Explore Our Services
  </Button>
</Box>
                  
                </Stack>
                
              </Box>
            </Paper>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
}

export default Contact;