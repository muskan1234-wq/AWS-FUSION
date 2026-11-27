import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
} from "@mui/material";

import {
  FaAws,
  FaLinux,
  FaShieldAlt,
  FaCogs,
  FaGraduationCap,
  FaUsers,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const navigate = useNavigate();

  const services = [
    {
      icon: FaAws,
      title: "AWS Cloud Solutions",
      description:
        "Deploy scalable and secure AWS infrastructures with best practices and cost optimization.",
      features: [
        "EC2 & Auto Scaling",
        "S3 For Storage",
        "RDS For Database",
        "SNS & KMS",
      ],
      color: "#f97316",
      lightColor: "#fff7ed",
    },
    {
      icon: FaLinux,
      title: "Linux System Administration",
      description:
        "Optimize and manage your Linux environments with advanced system administration skills.",
      features: [
        "Linux Architecture",
        "Permission & User Management",
        "Process Management",
        "Network Administration",
      ],
      color: "#3b82f6",
      lightColor: "#eff6ff",
    },
    {
      icon: FaShieldAlt,
      title: "Cloud Security",
      description:
        "Protect your cloud workloads with robust security strategies and compliance frameworks.",
      features: [
        "IAM & Access Control",
        "VPC Security",
        "Encryption",
        "CloudWatch",
      ],
      color: "#ef4444",
      lightColor: "#fef2f2",
    },
    {
      icon: FaCogs,
      title: "DevOps Consulting",
      description:
        "Implement CI/CD pipelines and Infrastructure as Code with AWS best practices.",
      features: [
        "CI/CD Pipelines",
        "Infrastructure as Code",
        "Containerization",
        "Monitoring & Logging",
      ],
      color: "#22c55e",
      lightColor: "#f0fdf4",
    },
    {
      icon: FaGraduationCap,
      title: "Certification",
      description:
        "Comprehensive training programs to help you ace AWS and Linux certifications.",
      features: [
        "AWS Fusion Certificate",
        "Student Workshop Report",
        "Project Documentation",
        "Hands-on Labs",
      ],
      color: "#9333ea",
      lightColor: "#faf5ff",
    },
    {
      icon: FaUsers,
      title: "College / Corporate Training",
      description:
        "Customized training programs for teams and organizations to upskill their workforce.",
      features: [
        "Team Workshops",
        "Career Guidance",
        "Friendly Mentorship",
        "Flexible Training Modes",
      ],
      color: "#0d9488",
      lightColor: "#f0fdfa",
    },
  ];

  const goToContact = () => {
    navigate("/contact");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Box
      id="services"
      ref={ref}
      sx={{
        py: { xs: 7, md: 12 },
        backgroundColor: "#ffffff",
      }}
    >
      <Container maxWidth="lg">
        {/* Heading Section */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <Box
            sx={{
              textAlign: "center",
              width: "100%",
              mb: 8,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: "#111827",
                mb: 3,
                mt: 6,
                fontSize: { xs: "30px", md: "45px" },
              }}
            >
              Our Services
            </Typography>

            <Box
              sx={{
                width: 100,
                height: 4,
                mx: "auto",
                mb: 4,
                borderRadius: 5,
                background:
                  "linear-gradient(to right, #3b82f6, #9333ea)",
              }}
            />

            <Typography
              sx={{
                fontSize: { xs: "16px", md: "20px" },
                color: "#6b7280",
                maxWidth: 750,
                mx: "auto",
                lineHeight: 1.8,
              }}
            >
              Comprehensive cloud solutions and training programs
              designed to accelerate your digital transformation.
            </Typography>
          </Box>
        </motion.div>

        {/* Services Cards */}

        <Grid container spacing={4}>
          {services.map((service, index) => {
            const ServiceIcon = service.icon;

            return (
              <Grid
                size={{ xs: 12, sm: 6, lg: 4 }}
                key={service.title}
              >
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    scale: 1.02,
                    y: -5,
                  }}
                  style={{
                    width: "100%",
                    minWidth: 0,
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      height: "100%",
                      minHeight: { xs: 430, md: 430 },
                      p: { xs: 3, md: 3 },
                      borderRadius: 4,
                      background: service.lightColor,
                      border: "1px solid #e5e7eb",
                      position: "relative",
                      overflow: "visible",
                      display: "flex",
                      flexDirection: "column",
                      transition: "all 0.3s ease",

                      "&:hover": {
                        boxShadow: "0px 15px 35px rgba(0,0,0,0.10)",
                        borderColor: service.color,
                      },
                    }}
                  >
                    {/* Background Decoration */}

                    <Box
                      sx={{
                        position: "absolute",
                        width: 150,
                        height: 150,
                        borderRadius: "50%",
                        background: service.color,
                        opacity: 0.04,
                        top: -50,
                        right: -50,
                        pointerEvents: "none",
                      }}
                    />

                    {/* Icon */}

                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      style={{
                        width: "fit-content",
                        marginBottom: 24,
                      }}
                    >
                      <Box
                        sx={{
                          width: 65,
                          height: 65,
                          borderRadius: 3,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: service.color,
                          color: "#ffffff",
                          fontSize: 32,
                          boxShadow: `0px 6px 15px ${service.color}55`,
                        }}
                      >
                        <ServiceIcon />
                      </Box>
                    </motion.div>

                    {/* Title */}

                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 750,
                        color: "#111827",
                        mb: 2,
                        fontSize: 22,
                        position: "relative",
                      }}
                    >
                      {service.title}
                    </Typography>

                    {/* Description */}

                    <Typography
                      sx={{
                        color: "#4b5563",
                        lineHeight: 1.8,
                        mb: 3,
                        fontSize: 15,
                      }}
                    >
                      {service.description}
                    </Typography>

                    {/* Features */}

                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: {
                          xs: "repeat(2, minmax(0, 1fr))",
                          md: "1fr",
                        },
                        gap: { xs: 1.2, md: 0.8 },
                        mb: 3,
                        width: "100%",
                        position: "relative",
                      }}
                    >
                      {service.features.map((feature, featureIndex) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, x: -15 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{
                            duration: 0.5,
                            delay:
                              index * 0.1 +
                              featureIndex * 0.08 +
                              0.3,
                          }}
                          style={{
                            width: "100%",
                            minWidth: 0,
                          }}
                        >
                          <Box
                            sx={{
                              width: "100%",
                              minHeight: { xs: 58, md: 34 },
                              height: "auto",
                              boxSizing: "border-box",
                              display: "flex",
                              alignItems: "center",
                              gap: 0.7,
                              px: { xs: 1.2, md: 1 },
                              py: { xs: 1, md: 0.3 },
                              borderRadius: 2,
                              background: "#ffffff",
                              border: "1px solid #e5e7eb",
                            }}
                          >
                            <Box
                              sx={{
                                width: 8,
                                height: 8,
                                minWidth: 8,
                                borderRadius: "50%",
                                background: service.color,
                                flexShrink: 0,
                              }}
                            />

                            <Typography
                              sx={{
                                color: "#4b5563",
                                fontSize: {
                                  xs: 9.5,
                                  sm: 10.5,
                                  md: 11,
                                },
                                lineHeight: 1.2,
                                whiteSpace: "normal",
                                overflowWrap: "anywhere",
                                flex: 1,
                                minWidth: 0,
                              }}
                            >
                              {feature}
                            </Typography>
                          </Box>
                        </motion.div>
                      ))}
                    </Box>

                    {/* Learn More Button */}

                    <Box sx={{ mt: "auto" }}>
                      <Button
                        fullWidth
                        variant="contained"
                        onClick={goToContact}
                        sx={{
                          py: 1.3,
                          borderRadius: 2.5,
                          background: service.color,
                          color: "#ffffff",
                          fontWeight: 700,
                          textTransform: "none",
                          fontSize: 15,
                          boxShadow: "none",

                          "&:hover": {
                            background: service.color,
                            filter: "brightness(0.9)",
                            boxShadow: 3,
                          },
                        }}
                      >
                        Learn More
                      </Button>
                    </Box>
                  </Paper>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>

        {/* Call To Action */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Box
            sx={{
              mt: 10,
              p: { xs: 4, md: 7 },
              borderRadius: 4,
              textAlign: "center",
              color: "#ffffff",
              background:
                "linear-gradient(110deg, #2563eb, #9333ea)",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                mb: 2,
                fontSize: { xs: 25, md: 34 },
              }}
            >
              Ready to Transform Your Cloud Journey?
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: 15, md: 19 },
                mb: 4,
                opacity: 0.9,
                maxWidth: 750,
                mx: "auto",
                lineHeight: 1.7,
              }}
            >
              Join hundreds of professionals who have advanced their
              careers with AWS Fusion.
            </Typography>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={goToContact}
                variant="contained"
                sx={{
                  backgroundColor: "#ffffff",
                  color: "#2563eb",
                  px: 4,
                  py: 1.5,
                  borderRadius: 50,
                  fontSize: 17,
                  fontWeight: 700,
                  textTransform: "none",

                  "&:hover": {
                    backgroundColor: "#f3f4f6",
                  },
                }}
              >
                Start Your Journey Today
              </Button>
            </motion.div>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Services;