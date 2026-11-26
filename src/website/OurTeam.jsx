
import React from "react";
import { motion } from "framer-motion";

import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Stack,
  Avatar,
} from "@mui/material";

import {
  FaLinkedin,
  FaUsers,
  FaLightbulb,
  FaHandshake,
  FaRocket,
  FaArrowRight,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

const Team = () => {
  const navigate = useNavigate();

  // Replace sample details and images with actual team information.
  const teamMembers = [
    {
      name: "Team Member 1",
      role: "Founder & CEO",
      description:
        "Leading AWS Fusion with a vision to deliver quality cloud solutions and professional training.",
      image: "https://placehold.co/400x400/e0e7ff/1e3a8a?text=Founder",
      linkedin: "",
    },
    {
      name: "Team Member 2",
      role: "AWS Cloud Trainer",
      description:
        "Helping learners understand AWS cloud services through practical training and projects.",
      image: "https://placehold.co/400x400/dbeafe/1d4ed8?text=AWS+Trainer",
      linkedin: "",
    },
    {
      name: "Team Member 3",
      role: "Linux Administrator",
      description:
        "Focused on Linux system administration, server management and troubleshooting.",
      image: "https://placehold.co/400x400/dcfce7/166534?text=Linux",
      linkedin: "",
    },
    {
      name: "Team Member 4",
      role: "DevOps Engineer",
      description:
        "Working on automation, deployment processes and modern DevOps technologies.",
      image: "https://placehold.co/400x400/f3e8ff/6b21a8?text=DevOps",
      linkedin: "",
    },
  ];

  const values = [
    {
      icon: <FaUsers />,
      title: "Teamwork",
      description:
        "We believe in collaboration, sharing knowledge and achieving goals together.",
    },
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description:
        "We encourage new ideas, continuous learning and creative problem-solving.",
    },
    {
      icon: <FaHandshake />,
      title: "Collaboration",
      description:
        "We build strong relationships through trust, respect and communication.",
    },
    {
      icon: <FaRocket />,
      title: "Growth",
      description:
        "We focus on professional development and creating new opportunities.",
    },
  ];

  return (
    <Box sx={{ overflow: "hidden" }}>

      {/* HERO SECTION */}

      <Box
        sx={{
          py: { xs: 9, md: 13 },
          color: "#ffffff",
          textAlign: "center",
          background:
            "linear-gradient(120deg, #0f172a, #1e3a8a, #4338ca)",
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              sx={{
                color: "#93c5fd",
                fontWeight: 700,
                letterSpacing: 2,
                mb: 2,
                mt:6,
              }}
            >
              THE PEOPLE BEHIND AWS FUSION
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: 38, md: 55 },
                fontWeight: 800,
                mb: 3,
                mt:6,
              }}
            >
              Meet Our Team
            </Typography>

            <Typography
              sx={{
                color: "#dbeafe",
                fontSize: { xs: 16, md: 19 },
                lineHeight: 1.8,
                maxWidth: 750,
                mx: "auto",
              }}
            >
              Great people make great things happen. Meet the passionate
              individuals working together to create learning opportunities
              and deliver technology solutions.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* INTRODUCTION SECTION */}

      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Grid container spacing={6} alignItems="center">

          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                minHeight: 320,
                borderRadius: 4,
                background:
                  "linear-gradient(135deg, #dbeafe, #ede9fe)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <FaUsers
                style={{
                  fontSize: "clamp(120px, 20vw, 190px)",
                  color: "#2563eb",
                }}
              />
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              sx={{
                color: "#2563eb",
                fontWeight: 700,
                mb: 2,
              }}
            >
              OUR PEOPLE, OUR STRENGTH
            </Typography>

            <Typography
              variant="h3"
              sx={{
                color: "#111827",
                fontWeight: 800,
                fontSize: { xs: 29, md: 40 },
                mb: 3,
              }}
            >
              Together We Build a Better Digital Future
            </Typography>

            <Typography
              sx={{
                color: "#6b7280",
                lineHeight: 1.9,
                fontSize: 16,
                mb: 3,
              }}
            >
              At AWS Fusion, our team brings together knowledge,
              creativity and a passion for technology. We work
              collaboratively to deliver cloud solutions and
              meaningful learning experiences.
            </Typography>

            <Typography
              sx={{
                color: "#6b7280",
                lineHeight: 1.9,
                fontSize: 16,
              }}
            >
              Every team member contributes unique skills and ideas.
              Together, we aim to help individuals and businesses
              grow in the ever-changing technology landscape.
            </Typography>
          </Grid>
        </Grid>
      </Container>

      {/* TEAM MEMBERS SECTION */}

      <Box sx={{ backgroundColor: "#f8fafc", py: { xs: 7, md: 11 } }}>
        <Container maxWidth="lg">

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
              sx={{
                color: "#2563eb",
                fontWeight: 700,
                mb: 2,
              }}
            >
              OUR PROFESSIONALS
            </Typography>

            <Typography
              variant="h3"
              sx={{
                color: "#111827",
                fontWeight: 800,
                fontSize: { xs: 29, md: 40 },
                mb: 2,
              }}
            >
              The Team Behind Our Success
            </Typography>

            <Typography color="#6b7280" maxWidth={650} mx="auto">
              Meet the people whose dedication, knowledge and
              teamwork drive AWS Fusion forward.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {teamMembers.map((member, index) => (
              <Grid
                size={{ xs: 12, sm: 6, md: 3 }}
                key={member.name}
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      height: "100%",
                      overflow: "hidden",
                      borderRadius: 4,
                      textAlign: "center",
                      border: "1px solid #e5e7eb",
                      transition: "0.3s",
                      "&:hover": {
                        boxShadow: 5,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        background:
                          "linear-gradient(135deg, #dbeafe, #ede9fe)",
                        pt: 4,
                        pb: 2,
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <Avatar
                        src={member.image}
                        alt={member.name}
                        sx={{
                          width: 145,
                          height: 145,
                          border: "5px solid white",
                          boxShadow: 3,
                        }}
                      />
                    </Box>

                    <Box sx={{ p: 3 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 800,
                          color: "#111827",
                          mb: 1,
                        }}
                      >
                        {member.name}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#2563eb",
                          fontWeight: 700,
                          fontSize: 14,
                          mb: 2,
                        }}
                      >
                        {member.role}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#6b7280",
                          fontSize: 14,
                          lineHeight: 1.8,
                          mb: 2,
                        }}
                      >
                        {member.description}
                      </Typography>

                      {member.linkedin && (
                        <Button
                          component="a"
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            color: "#0a66c2",
                            minWidth: 40,
                            fontSize: 22,
                          }}
                        >
                          <FaLinkedin />
                        </Button>
                      )}
                    </Box>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* OUR CULTURE SECTION */}

      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 11 } }}>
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
            sx={{
              color: "#2563eb",
              fontWeight: 700,
              mb: 2,
            }}
          >
            WHAT MAKES US DIFFERENT
          </Typography>

          <Typography
            variant="h3"
            sx={{
              color: "#111827",
              fontWeight: 800,
              fontSize: { xs: 29, md: 40 },
              mb: 2,
            }}
          >
            Our Team Culture
          </Typography>

          <Typography color="#6b7280" maxWidth={650} mx="auto">
            We believe in creating an environment where people
            can learn, collaborate and grow together.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {values.map((value, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={value.title}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -7 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    height: "100%",
                    minHeight: 220,
                    borderRadius: 3,
                    textAlign: "center",
                    border: "1px solid #e5e7eb",
                  }}
                >
                  <Box
                    sx={{
                      width: 65,
                      height: 65,
                      mx: "auto",
                      mb: 3,
                      borderRadius: "50%",
                      backgroundColor: "#eff6ff",
                      color: "#2563eb",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 27,
                    }}
                  >
                    {value.icon}
                  </Box>

                  <Typography
                    variant="h6"
                    fontWeight={800}
                    color="#111827"
                    mb={2}
                  >
                    {value.title}
                  </Typography>

                  <Typography
                    color="#6b7280"
                    fontSize={14}
                    lineHeight={1.8}
                  >
                    {value.description}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* JOIN OUR TEAM CTA */}

      <Box
        sx={{
          py: { xs: 7, md: 10 },
          background:
            "linear-gradient(120deg, #1d4ed8, #4338ca)",
          color: "#ffffff",
        }}
      >
        <Container maxWidth="md">
          <Box textAlign="center">
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: { xs: 28, md: 40 },
                mb: 3,
              }}
            >
              Want to Be Part of Our Team?
            </Typography>

            <Typography
              sx={{
                color: "#dbeafe",
                fontSize: { xs: 15, md: 18 },
                lineHeight: 1.8,
                mb: 4,
              }}
            >
              We are always interested in connecting with passionate
              people who love technology, learning and innovation.
              Explore opportunities to grow with AWS Fusion.
            </Typography>

            <Button
              variant="contained"
              endIcon={<FaArrowRight />}
              onClick={() => navigate("/careers")}
              sx={{
                backgroundColor: "#ffffff",
                color: "#2563eb",
                px: 4,
                py: 1.6,
                borderRadius: 2,
                fontSize: 16,
                fontWeight: 700,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#eff6ff",
                },
              }}
            >
              Explore Careers
            </Button>
          </Box>
        </Container>
      </Box>

    </Box>
  );
};

export default Team;
