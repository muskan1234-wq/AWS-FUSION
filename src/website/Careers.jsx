
import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Stack,
  Chip,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaGraduationCap,
  FaLaptopCode,
  FaCloud,
  FaUsers,
  FaArrowRight,
  FaRocket,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const opportunities = [
  {
    icon: <FaCloud />,
    title: "AWS Cloud Intern",
    type: "Internship",
    mode: "Remote / On-site",
    description:
      "Learn cloud computing, AWS services, EC2, S3, IAM and cloud deployment through practical projects.",
    skills: ["AWS", "Cloud Computing", "Linux"],
  },
  {
    icon: <FaLaptopCode />,
    title: "DevOps Engineer",
    type: "Full-time",
    mode: "On-site",
    description:
      "Work with CI/CD pipelines, automation tools, Docker, Kubernetes and cloud infrastructure.",
    skills: ["DevOps", "Docker", "Linux"],
  },
  {
    icon: <FaBriefcase />,
    title: "Linux Administrator",
    type: "Full-time",
    mode: "On-site",
    description:
      "Manage Linux servers, system configurations, user permissions and server monitoring.",
    skills: ["Linux", "Networking", "Shell Scripting"],
  },
];

function Careers() {
  const navigate = useNavigate();

  return (
    <Box sx={{ overflow: "hidden", bgcolor: "#f8fafc" }}>

      {/* HERO SECTION */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #071b3a, #075985)",
          color: "white",
          py: { xs: 9, md: 13 },
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Chip
              label="CAREER OPPORTUNITIES"
              sx={{
                bgcolor: "rgba(255,255,255,0.15)",
                color: "white",
                mb: 3,
                mt:6,
                fontWeight: 600,
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2.3rem", md: "3.7rem" },
                mb: 3,
              }}
            >
              Build Your Future With AWS Fusion
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", md: "1.2rem" },
                color: "#dbeafe",
                lineHeight: 1.8,
                mb: 4,
              }}
            >
              Explore exciting opportunities, develop your skills and become
              part of a team that believes in learning, innovation and growth.
            </Typography>

            <Button
              variant="contained"
              endIcon={<FaArrowRight />}
              onClick={() =>
                document.getElementById("openings")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              sx={{
                bgcolor: "#38bdf8",
                color: "#082f49",
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontWeight: 700,
                "&:hover": { bgcolor: "#7dd3fc" },
              }}
            >
              Explore Opportunities
            </Button>
          </motion.div>
        </Container>
      </Box>

      {/* INTRODUCTION */}
      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Grid container spacing={5} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              sx={{
                color: "#0284c7",
                fontWeight: 700,
                mb: 2,
                letterSpacing: 1,
              }}
            >
              CAREER AT AWS FUSION
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: "#0f172a",
                mb: 3,
                fontSize: { xs: "2rem", md: "2.7rem" },
              }}
            >
              Grow Your Skills. Build Your Career.
            </Typography>

            <Typography
              sx={{ color: "#64748b", lineHeight: 1.9, mb: 3 }}
            >
              At AWS Fusion, we believe that great people create great
              opportunities. We encourage continuous learning, teamwork and
              innovation.
            </Typography>

            <Typography sx={{ color: "#64748b", lineHeight: 1.9 }}>
              Whether you are a fresher looking for your first opportunity or
              an experienced professional seeking new challenges, explore
              opportunities to grow with us.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, md: 5 },
                borderRadius: 4,
                bgcolor: "#e0f2fe",
                textAlign: "center",
              }}
            >
              <FaRocket size={75} color="#0284c7" />

              <Typography
                variant="h4"
                sx={{ fontWeight: 800, color: "#0f172a", mt: 3, mb: 2 }}
              >
                Your Journey Starts Here
              </Typography>

              <Typography sx={{ color: "#475569", lineHeight: 1.8 }}>
                Learn new technologies, work on practical projects and take
                the next step towards your professional goals.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* WHY JOIN US */}
      <Box sx={{ bgcolor: "white", py: { xs: 7, md: 9 } }}>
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
              variant="h3"
              sx={{
                fontWeight: 800,
                color: "#0f172a",
                fontSize: { xs: "2rem", md: "2.6rem" },
              }}
            >
              Why Join AWS Fusion?
            </Typography>

            <Typography sx={{ color: "#64748b", mt: 2 }}>
              Discover an environment where learning and growth go together.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {[
              {
                icon: <FaGraduationCap />,
                title: "Continuous Learning",
                description:
                  "Improve your technical knowledge through practical learning and guidance.",
              },
              {
                icon: <FaUsers />,
                title: "Team Collaboration",
                description:
                  "Work with a supportive team and share ideas to solve challenges.",
              },
              {
                icon: <FaRocket />,
                title: "Career Growth",
                description:
                  "Develop professional skills and explore new career opportunities.",
              },
            ].map((item, index) => (
              <Grid size={{ xs: 12, md: 4 }} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    height: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: 3,
                    textAlign: "center",
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 65,
                      height: 65,
                      borderRadius: 3,
                      bgcolor: "#e0f2fe",
                      color: "#0284c7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 3,
                      fontSize: 28,
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography variant="h6" fontWeight={700} mb={2}>
                    {item.title}
                  </Typography>

                  <Typography sx={{ color: "#64748b", lineHeight: 1.8 }}>
                    {item.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* JOB OPENINGS */}
      <Container
        id="openings"
        maxWidth="lg"
        sx={{ py: { xs: 7, md: 10 } }}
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
              color: "#0f172a",
              fontSize: { xs: "2rem", md: "2.6rem" },
            }}
          >
            Explore Opportunities
          </Typography>

          <Typography sx={{ color: "#64748b", mt: 2 }}>
            Find a role that matches your skills and career interests.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {opportunities.map((job, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                style={{ height: "100%" }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    height: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: 3,
                    display: "flex",
                    flexDirection: "column",
                    transition: "0.3s",
                    "&:hover": {
                      borderColor: "#0284c7",
                      boxShadow: "0 15px 35px rgba(2,132,199,0.10)",
                      transform: "translateY(-5px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 55,
                      height: 55,
                      borderRadius: 2,
                      bgcolor: "#e0f2fe",
                      color: "#0284c7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 25,
                      mb: 3,
                    }}
                  >
                    {job.icon}
                  </Box>

                  <Typography variant="h5" fontWeight={700} mb={2}>
                    {job.title}
                  </Typography>

                  <Stack direction="row" spacing={1} mb={2}>
                    <Chip
                      label={job.type}
                      size="small"
                      color="primary"
                    />
                    <Chip label={job.mode} size="small" />
                  </Stack>

                  <Typography
                    sx={{
                      color: "#64748b",
                      lineHeight: 1.8,
                      mb: 3,
                      flexGrow: 1,
                    }}
                  >
                    {job.description}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1}
                    flexWrap="wrap"
                    useFlexGap
                    mb={3}
                  >
                    {job.skills.map((skill, i) => (
                      <Chip
                        key={i}
                        label={skill}
                        size="small"
                        variant="outlined"
                      />
                    ))}
                  </Stack>

                  <Button
                    fullWidth
                    variant="contained"
                    endIcon={<FaArrowRight />}
                    onClick={() => navigate("/contact")}
                    sx={{
                      py: 1.2,
                      borderRadius: 2,
                      bgcolor: "#0284c7",
                      "&:hover": { bgcolor: "#0369a1" },
                    }}
                  >
                    Apply Now
                  </Button>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <Typography
          textAlign="center"
          sx={{ color: "#64748b", mt: 4, fontSize: 14 }}
        >
          Note: These are sample opportunity listings. Update them according
          to actual vacancies.
        </Typography>
      </Container>

      {/* FINAL CTA */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #071b3a, #075985)",
          py: { xs: 7, md: 9 },
          color: "white",
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: "2rem", md: "2.7rem" },
            }}
          >
            Ready to Start Your Journey?
          </Typography>

          <Typography sx={{ color: "#dbeafe", mb: 4, lineHeight: 1.8 }}>
            Take the next step towards your career. Connect with AWS Fusion
            and explore new possibilities.
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/contact")}
            sx={{
              bgcolor: "#38bdf8",
              color: "#082f49",
              px: 4,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700,
              "&:hover": { bgcolor: "#7dd3fc" },
            }}
          >
            Contact Us
          </Button>
        </Container>
      </Box>
    </Box>
  );
}

export default Careers;
