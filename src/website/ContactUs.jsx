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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus(null);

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

  const contactInfo = [
    {
      icon: Email,
      label: "Email",
      value: "thepenguin.cloud@gmail.com",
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
      href: "https://www.instagram.com/thepenguin.cloud?lqvp=MTNzN2MzdzJyazR0eA==",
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
      <Container
        maxWidth="lg"
        sx={{
          px: { xs: 2, sm: 2, md: 3 },
          boxSizing: "border-box",
          width: "100%",
        }}
      >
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
              xs: "minmax(0, 1fr)",
              md: "minmax(0, 1fr) minmax(0, 1fr)",
            },
            gap: { xs: 3, md: 4 },
            alignItems: "stretch",
            width: "100%",
            minWidth: 0,
            boxSizing: "border-box",
          }}
        >
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{ height: "100%", minWidth: 0 }}
          >
            <Paper
              elevation={3}
             sx={{
  p: { xs: 2.5, sm: 3, md: 3.5 },
  borderRadius: 4,
  height: "100%",
  width: "100%",
  minWidth: 0,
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
                Contact Information
              </Typography>

              {/* Contact Details */}
              <Stack
                spacing={2.5}
                sx={{
                  width: "100%",
                  alignItems: "stretch",
                  ml: 0,
                  pl: 0,
                  minWidth: 0,
                }}
              >
                {contactInfo.map((info) => {
                  const Icon = info.icon;

                  return (
                    <Box
                      key={info.label}
                      component={motion.a}
                      href={info.href}
                      target={info.label === "Location" ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-start",
                        width: "100%",
                        gap: { xs: 1.5, sm: 2 },
                        p: 0,
                        m: 0,
                        textDecoration: "none",
                        color: "inherit",
                        textAlign: "left",
                        minWidth: 0,
                      }}
                    >
                      <Box
                        sx={{
                          width: { xs: 42, sm: 48 },
                          height: { xs: 42, sm: 48 },
                          minWidth: { xs: 42, sm: 48 },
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

                      <Box
                        sx={{
                          minWidth: 0,
                          flex: 1,
                        }}
                      >
                        <Typography
                          sx={{
                            color: "#64748b",
                            fontSize: "13px",
                            textAlign: "left",
                            mb: 0.4,
                          }}
                        >
                          {info.label}
                        </Typography>

                       <Typography
  sx={{
    fontWeight: 600,
    color: "#111827",
    fontSize: { xs: "5px", sm: "12px" },
    lineHeight: 1.5,
    whiteSpace: "nowrap",
    textAlign: "left",
    display: "block",
    width: "max-content",
    maxWidth: "none",
    whiteSpace: "nowrap",
letterSpacing: "-0.4px",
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
                  pl: { xs: 0, sm: 8, md: 12 },
                  width: "100%",
                  boxSizing: "border-box",
                  minWidth: 0,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                    mt: 3,
                    ml: { xs: -4, sm: -2, md: -16 },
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
                    pl: { xs: 5, sm: 11, md: 3 },
                    justifyContent: "flex-start",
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
              <Box sx={{ mt: 3, minWidth: 0 }}>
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
                    title="The Penguin Location - Pune"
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
              minWidth: 0,
            }}
          >
            <Paper
              elevation={3}
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: 4,
                height: "auto",
                width: "100%",
                minWidth: 0,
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
                        fontSize: { xs: "8px", sm: "12px" },
                        textAlign: "center",
                      }}
                    >
                      Your details are secure. We'll get back to you within
                      24–48 hours.
                    </Typography>
                  </Stack>

                  <Box
                    component="img"
                    src="/contact.png"
                    alt="Contact The Penguin"
                    sx={{
  width: "100%",
  maxWidth: "520px",
  height: { xs: "200px", sm: "300px" },
  objectFit: "contain",
  borderRadius: "14px",
  mt: 2,
  display: "block",
}}
                  />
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