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
  Handshake,
  Monitor,
  Rocket,
  Users,
} from "lucide-react";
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
    title: "Industry Connections",
    description:
      "Building relationships with colleges and technology professionals.",
    icon: Handshake,
  },
  {
    title: "Practical Tech Labs",
    description:
      "Bringing real-world cloud and DevOps experience into learning.",
    icon: Monitor,
  },
  {
    title: "New Opportunities",
    description:
      "Creating pathways for students to explore technology careers.",
    icon: Rocket,
  },
  {
    title: "Growing Network",
    description:
      "Expanding our reach across colleges and learning communities.",
    icon: Users,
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
      fontSize: { xs: "30px", md: "45px" },
      mt: 6,
      textAlign: "center",
      width: "100%",
    }}
  >
    About The Penguin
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
                The Journey of Innovation & Growth
              </Typography>

             <Stack spacing={3}>
  {milestones.map((milestone, index) => {
    const Icon = milestone.icon;

    return (
      <motion.div
        key={milestone.title}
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
          spacing={2.5}
        >
          {/* Blue Circle Icon */}
          <Box
            sx={{
  width: 70,
  height: 70,
  minWidth: 70,
  borderRadius: "50%",
  bgcolor: "#2454CC",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}}
          >
<Icon size={26} color="#FFFFFF" strokeWidth={2} />
          </Box>

          {/* Text Content */}
          <Stack spacing={1}>
            <Typography
              variant="h6"
              fontWeight={700}
              color="white"
            >
              {milestone.title}
            </Typography>

            <Typography
              variant="body1"
              color="white"
            >
              {milestone.description}
            </Typography>
          </Stack>
        </Stack>
      </motion.div>
    );
  })}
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