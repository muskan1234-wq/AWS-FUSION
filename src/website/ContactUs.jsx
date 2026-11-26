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
} from "@mui/icons-material";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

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
      value: "+91 7030043927",
      href: "tel:+917030043927",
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
      href: "https://web.whatsapp.com/send?phone=917030043927",
      name: "WhatsApp",
      color: "#25D366",
    },
  ];

  return (
    <Box
      component="section"
      id="contact"
      sx={{
        py: { xs: 7, md: 12 },
        backgroundColor: "#f8fafc",
      }}
    >
      <Container maxWidth="lg">

        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <Box textAlign="center" mb={8}>

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "34px", sm: "45px" },
                fontWeight: 800,
                color: "#111827",
                mb: 2,
                mt:5,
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
                background: "linear-gradient(to right, #3b82f6, #9333ea)",
              }}
            />

            <Typography
              sx={{
                fontSize: { xs: "16px", md: "19px" },
                color: "#64748b",
                maxWidth: 750,
                mx: "auto",
                mt:5,
                mb:5,
                lineHeight: 1.7,
              }}
            >
              Ready to start your cloud journey? Contact us today
              for personalized training solutions.
            </Typography>

          </Box>
        </motion.div>

        {/* Main Content */}
        <Box
          ref={ref}
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 4,
            alignItems: "stretch",
          }}
        >

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Paper
              elevation={4}
              sx={{
                p: { xs: 3, md: 4 },
                borderRadius: 4,
                height: "100%",
              }}
            >

              <Typography
                variant="h5"
                fontWeight={700}
                color="#111827"
                mb={3}
              >
                Contact Information
              </Typography>

              {/* Contact Details */}
              <Stack spacing={2}>

                {contactInfo.map((info, index) => {
                  const Icon = info.icon;

                  return (
                    <motion.a
                      key={info.label}
                      href={info.href}
                      target={
                        info.label === "Location" ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      whileHover={{ x: 5 }}
                      style={{
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        padding: "12px",
                        borderRadius: "12px",
                        color: "inherit",
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          minWidth: 50,
                          borderRadius: 3,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background:
                            "linear-gradient(to right, #3b82f6, #9333ea)",
                          color: "#fff",
                        }}
                      >
                        <Icon />
                      </Box>

                      <Box>
                        <Typography
                          variant="body2"
                          color="#64748b"
                        >
                          {info.label}
                        </Typography>

                        <Typography
                          fontWeight={600}
                          color="#111827"
                          sx={{
                            wordBreak: "break-word",
                          }}
                        >
                          {info.value}
                        </Typography>
                      </Box>
                    </motion.a>
                  );
                })}

              </Stack>

              {/* Social Media */}
              <Box
                sx={{
                  mt: 4,
                  pt: 3,
                  borderTop: "1px solid #e5e7eb",
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={700}
                  mb={2}
                  color="#111827"
                >
                  Follow Us
                </Typography>

                <Stack direction="row" spacing={2}>

                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <motion.div
                        key={social.name}
                        whileHover={{ scale: 1.15, y: -3 }}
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
              <Box mt={4}>

                <Typography
                  variant="h6"
                  fontWeight={700}
                  color="#111827"
                  mb={2}
                >
                  Our Location
                </Typography>

                <Box
                  sx={{
                    width: "100%",
                    height: 250,
                    borderRadius: 3,
                    overflow: "hidden",
                    boxShadow: 2,
                  }}
                >
                  <iframe
                    src="https://www.google.com/maps?q=Pune,Maharashtra,India&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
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
                  mt={2}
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
          >
            <Paper
              elevation={4}
              sx={{
                p: { xs: 3, md: 4 },
                borderRadius: 4,
                height: "100%",
              }}
            >

              <Typography
                variant="h5"
                fontWeight={700}
                color="#111827"
                mb={3}
              >
                Send us a Message
              </Typography>

              {/* Success Message */}
              {submitStatus === "success" && (
                <Alert severity="success" sx={{ mb: 3 }}>
                  Message sent successfully! We'll get back to you soon.
                </Alert>
              )}

              {/* Contact Form */}
              <Box
                component="form"
                onSubmit={handleSubmit}
              >

                <Stack spacing={3}>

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
                    rows={6}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment
                          position="start"
                          sx={{ alignSelf: "flex-start", mt: 1.5 }}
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
                      py: 1.8,
                      borderRadius: 3,
                      fontSize: 17,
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