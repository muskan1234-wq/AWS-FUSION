import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Stack,
  LinearProgress,
} from "@mui/material";

import {
  FaAws,
  FaLinux,
  FaCogs,
  FaShieldAlt,
} from "react-icons/fa";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const skills = [
    {
      name: "AWS Cloud",
      percentage: 95,
      icon: FaAws,
      color: "#f97316",
    },
    {
      name: "Linux Administration",
      percentage: 90,
      icon: FaLinux,
      color: "#3b82f6",
    },
    {
      name: "DevOps",
      percentage: 85,
      icon: FaCogs,
      color: "#22c55e",
    },
    {
      name: "Cloud Security",
      percentage: 88,
      icon: FaShieldAlt,
      color: "#ef4444",
    },
  ];

  const milestones = [
    {
      month: "April",
      title: "AWS Fusion Founded",
      description: "Started our journey in cloud education.",
    },
    {
      month: "May",
      title: "20+ Students",
      description: "Reached our first major milestone.",
    },
    {
      month: "June",
      title: "College / Corporate Training",
      description: "Expanded to enterprise solutions.",
    },
    {
      month: "July",
      title: "Great Insight",
      description: "Started sharing valuable industry insights.",
    },
    {
      month: "August",
      title: "50+ Graduates",
      description: "Celebrating continued growth.",
    },
  ];

  const stats = [
    {
      number: "50+",
      label: "Students Trained",
      icon: "👨‍🎓",
    },
    {
      number: "50+",
      label: "AWS Projects",
      icon: "☁️",
    },
    {
      number: "98%",
      label: "Success Rate",
      icon: "📈",
    },
    {
      number: "24/7",
      label: "Support",
      icon: "🛟",
    },
  ];

  return (
    <Box
      id="about"
      ref={ref}
      sx={{
        py: { xs: 7, md: 12 },
        backgroundColor: "#f9fafb",
      }}
    >
      <Container maxWidth="lg">

        {/* Heading Section */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <Box textAlign="center" mb={8}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: "#111827",
                mb: 3,
                fontSize: { xs: "30px", md: "45px" },
                mt:6,
              }}
            >
              About AWS Fusion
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
                color: "#4b5563",
                maxWidth: 850,
                mx: "auto",
                lineHeight: 1.8,
              }}
            >
              AWS Fusion is a leading training and consulting company
              specializing in Cloud Computing, AWS Solutions, and Linux
              system administration. Our mission is to empower businesses
              and individuals with the skills to thrive in the digital era.
            </Typography>
          </Box>
        </motion.div>

        {/* Skills and Journey Section */}

        <Grid container spacing={6} sx={{ mb: 12 }}>

          {/* Our Expertise */}

          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "#111827",
                  mb: 5,
                  fontSize: { xs: "26px", md: "32px" },
                }}
              >
                Our Expertise
              </Typography>

              <Stack spacing={4}>
                {skills.map((skill, index) => {
                  const SkillIcon = skill.icon;

                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -30 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.6,
                        delay: 0.3 + index * 0.1,
                      }}
                    >
                      <Box>
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={2}
                          mb={1.5}
                        >
                          <Box
                            sx={{
                              fontSize: 28,
                              color: skill.color,
                              display: "flex",
                            }}
                          >
                            <SkillIcon />
                          </Box>

                          <Typography
                            sx={{
                              fontSize: 17,
                              fontWeight: 600,
                              color: "#374151",
                            }}
                          >
                            {skill.name}
                          </Typography>

                          <Typography
                            sx={{
                              ml: "auto !important",
                              color: "#6b7280",
                              fontSize: 14,
                            }}
                          >
                            {skill.percentage}%
                          </Typography>
                        </Stack>

                        <LinearProgress
                          variant="determinate"
                          value={isInView ? skill.percentage : 0}
                          sx={{
                            height: 12,
                            borderRadius: 10,
                            backgroundColor: "#e5e7eb",
                            "& .MuiLinearProgress-bar": {
                              backgroundColor: skill.color,
                              borderRadius: 10,
                              transition: "transform 1.5s ease",
                            },
                          }}
                        />
                      </Box>
                    </motion.div>
                  );
                })}
              </Stack>
            </motion.div>
          </Grid>

          {/* Our Journey */}

          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "#111827",
                  mb: 5,
                  fontSize: { xs: "26px", md: "32px" },
                }}
              >
                Our Journey 2025
              </Typography>

              <Stack spacing={3}>
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.month}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.6,
                      delay: 0.5 + index * 0.1,
                    }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={2}
                    >
                      <Box
                        sx={{
                          flexShrink: 0,
                          width: 65,
                          height: 65,
                          borderRadius: "50%",
                          background:
                            "linear-gradient(135deg, #3b82f6, #9333ea)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fff",
                          fontWeight: 700,
                          fontSize: 14,
                        }}
                      >
                        {milestone.month}
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            fontSize: 19,
                            fontWeight: 700,
                            color: "#111827",
                            mb: 0.5,
                          }}
                        >
                          {milestone.title}
                        </Typography>

                        <Typography
                          sx={{
                            color: "#6b7280",
                            fontSize: 15,
                            lineHeight: 1.6,
                          }}
                        >
                          {milestone.description}
                        </Typography>
                      </Box>
                    </Stack>
                  </motion.div>
                ))}
              </Stack>
            </motion.div>
          </Grid>
        </Grid>

        {/* Statistics Section */}

        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 6, md: 3 }} key={stat.label}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.7 + index * 0.1,
                }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Paper
                  elevation={3}
                  sx={{
                    textAlign: "center",
                    p: { xs: 2, md: 4 },
                    borderRadius: 3,
                    height: "100%",
                    transition: "0.3s",
                    "&:hover": {
                      boxShadow: 8,
                    },
                  }}
                >
                  <Typography sx={{ fontSize: 35, mb: 1 }}>
                    {stat.icon}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: { xs: 25, md: 32 },
                      fontWeight: 800,
                      color: "#2563eb",
                      mb: 1,
                    }}
                  >
                    {stat.number}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#4b5563",
                      fontWeight: 600,
                      fontSize: { xs: 13, md: 15 },
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
};

export default About;