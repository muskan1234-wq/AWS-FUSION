import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";

import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Paper,
  Stack,
} from "@mui/material";

import {
  FaAws,
  FaCloud,
  FaServer,
  FaShieldAlt,
  FaCode,
  FaGraduationCap,
  FaUsers,
  FaCheckCircle,
  FaArrowRight,
  FaLaptopCode,
  FaHeadset,
  FaCertificate,
  FaLinux,
} from "react-icons/fa";

import { FiPlus, FiMinus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [openFAQ, setOpenFAQ] = useState(0);

  // SERVICES DATA

  const services = [
    {
      icon: FaAws,
      title: "AWS Cloud Solutions",
      description:
        "Build scalable, secure and reliable cloud infrastructure using AWS technologies.",
      color: "#f97316",
    },
    {
      icon: FaServer,
      title: "Linux Administration",
      description:
        "Learn Linux server management, system administration and troubleshooting.",
      color: "#2563eb",
    },
    {
      icon: FaShieldAlt,
      title: "Cloud Security",
      description:
        "Secure cloud environments with access control and security best practices.",
      color: "#dc2626",
    },
    {
      icon: FaCode,
      title: "DevOps Consulting",
      description:
        "Improve development workflows with automation and CI/CD practices.",
      color: "#16a34a",
    },
    {
      icon: FaGraduationCap,
      title: "Professional Training",
      description:
        "Get practical training and guidance from industry-focused learning programs.",
      color: "#9333ea",
    },
    {
      icon: FaUsers,
      title: "Corporate Training",
      description:
        "Customized technical training programs for colleges and organizations.",
      color: "#0d9488",
    },
  ];

  // WHY CHOOSE US

  const reasons = [
    {
      icon: FaLaptopCode,
      title: "Practical Learning",
      description:
        "Learn through practical sessions, real-world examples and hands-on projects.",
    },
    {
      icon: FaUsers,
      title: "Expert Guidance",
      description:
        "Get guidance and mentorship to improve your technical knowledge.",
    },
    {
      icon: FaCertificate,
      title: "Career Development",
      description:
        "Build industry-relevant skills and prepare for professional opportunities.",
    },
    {
      icon: FaHeadset,
      title: "Continuous Support",
      description:
        "Get learning support and assistance throughout your training journey.",
    },
  ];

  // TRAINING PROGRAMS

  const programs = [
    {
      title: "AWS Cloud Computing",
      description:
        "Understand cloud fundamentals, AWS services, deployment and infrastructure management.",
      icon: FaAws,
      color: "#f97316",
    },
    {
      title: "Linux Administration",
      description:
        "Learn Linux commands, user management, permissions and server administration.",
      icon: FaServer,
      color: "#2563eb",
    },
    {
      title: "DevOps Training",
      description:
        "Explore CI/CD, automation, cloud deployment and modern DevOps practices.",
      icon: FaCloud,
      color: "#16a34a",
    },
  ];

  // FAQ DATA

  const faqs = [
    {
      question: "Why choose AWS Fusion for cloud training?",
      answer:
        "AWS Fusion focuses on practical learning, real-world projects and industry-oriented technical training to help individuals develop cloud computing skills.",
    },
    {
      question: "Do you offer official AWS certifications?",
      answer:
        "We provide training and preparation for AWS certifications, including AWS Solutions Architect, AWS DevOps Engineer and AWS SysOps Administrator.",
    },
    {
      question: "What about cloud security in your training programs?",
      answer:
        "Cloud security is covered through AWS security best practices, Identity and Access Management (IAM), VPC security, encryption and security monitoring.",
    },
    {
      question: "Do you provide corporate training for teams?",
      answer:
        "Yes! We offer customized technical training programs designed according to the learning requirements of colleges, organizations and corporate teams.",
    },
    {
      question: "What support do you provide after training completion?",
      answer:
        "We aim to provide continued learning support, technical guidance and career development assistance to help students grow professionally.",
    },
    {
      question: "Are the training materials and labs hands-on?",
      answer:
        "Our training approach includes practical exercises, guided labs and real-world project scenarios to help students develop technical skills.",
    },
    {
      question: "What are the prerequisites for AWS courses?",
      answer:
        "For beginner AWS courses, basic IT knowledge and familiarity with computers are helpful. Advanced courses may require some knowledge of system administration or development.",
    },
    {
      question: "Do you offer flexible learning schedules?",
      answer:
        "We aim to provide flexible learning options for students and working professionals. Contact our team to know about available batches and schedules.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  // REUSABLE SECTION HEADING

  const SectionHeading = ({ label, title, description }) => (
    <Box
      sx={{
        textAlign: "center",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        mb: { xs: 4, md: 7 },
      }}
    >
      <Typography
        sx={{
          color: "#2563eb",
          fontWeight: 800,
          letterSpacing: 2,
          mb: 1.5,
          fontSize: 13,
          textAlign: "center",
          width: "100%",
        }}
      >
        {label}
      </Typography>

      <Typography
        variant="h3"
        sx={{
          fontWeight: 800,
          color: "#111827",
          fontSize: { xs: 26, sm: 34, md: 42, lg: 38 },
          mb: 2,
          textAlign: "center",
          width: "100%",
        }}
      >
        {title}
      </Typography>

      {description && (
        <Typography
          sx={{
            color: "#64748b",
            fontSize: { xs: 14, md: 16 },
            maxWidth: 650,
            width: "100%",
            mx: "auto",
            lineHeight: 1.8,
            px: { xs: 1, md: 0 },
            textAlign: "center",
          }}
        >
          {description}
        </Typography>
      )}
    </Box>
  );

  return (
    <Box
      sx={{
        overflowX: "clip",
        width: "100%",
        backgroundColor: "#ffffff",
      }}
    >
      {/* HERO SECTION */}

      <Box
        sx={{
          minHeight: { xs: "auto", sm: "auto", md: "100vh" },
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(115deg, #1e3a8a 0%, #1d4ed8 55%, #3b82f6 100%)",
          color: "#ffffff",
          textAlign: "center",
          pt: { xs: 11, sm: 12, md: 10, lg: 7 },
          pb: { xs: 5, sm: 6, md: 5, lg: 3 },
        }}
      >
        {/* FLOATING CLOUDS */}

        {[
          { top: "20%", left: "5%", size: 35 },
          { top: "45%", left: "25%", size: 28 },
          { top: "70%", left: "15%", size: 38 },
          { top: "25%", right: "10%", size: 30 },
          { top: "55%", right: "25%", size: 35 },
          { bottom: "10%", right: "8%", size: 40 },
          { bottom: "25%", left: "45%", size: 28 },
          { top: "75%", right: "45%", size: 32 },
        ].map((cloud, index) => (
          <motion.div
            key={index}
            style={{
              position: "absolute",
              ...cloud,
              color: "#93c5fd",
              opacity: 0.22,
              pointerEvents: "none",
            }}
            animate={{
              x: [0, 25, 0],
              y: [0, -12, 0],
            }}
            transition={{
              duration: 5 + index,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FaCloud size={cloud.size} />
          </motion.div>
        ))}

        <Container
          maxWidth="xl"
          sx={{
            position: "relative",
            zIndex: 2,
            px: { xs: 2, sm: 3, md: 3, lg: 4 },
            maxWidth: { lg: "1280px" },
            mx: { lg: "auto" },
            textAlign: { lg: "center" },
          }}
        >
          {/* AWS AND LINUX ICONS */}

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Stack
              direction="row"
              spacing={3}
              justifyContent="center"
              alignItems="center"
              sx={{
                mb: { xs: 2.5, sm: 3, md: 5, lg: 2.5 },
                width: "100%",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <FaAws
                style={{
                  fontSize: "clamp(42px, 6vw, 85px)",
                  color: "#ffffff",
                }}
              />

              <FaLinux
                style={{
                  fontSize: "clamp(42px, 6vw, 85px)",
                  color: "#ffffff",
                }}
              />

              <FaCloud
                style={{
                  fontSize: "clamp(42px, 6vw, 85px)",
                  color: "#dbeafe",
                }}
              />
            </Stack>
          </motion.div>

          {/* MAIN HEADING */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Typography
              component="h1"
              sx={{
                fontSize: {
                  xs: "clamp(32px, 8vw, 42px)",
                  sm: "clamp(48px, 7vw, 75px)",
                  md: "clamp(65px, 6vw, 105px)",
                  lg: "clamp(54px, 3.4vw, 66px)",
                },
                fontWeight: 800,
                lineHeight: { xs: 1.2, md: 1.15 },
                letterSpacing: { xs: -0.7, md: -2 },
                mb: { xs: 2, md: 3, lg: 2 },
                whiteSpace: { xs: "normal", lg: "normal" },
                overflowWrap: "break-word",
                width: { lg: "100%" },
                maxWidth: { lg: "1250px" },
                mx: { lg: "auto" },
                textAlign: { lg: "center" },
              }}
            >
              Empowering Your{" "}
              <Box
                component="span"
                sx={{
                  background:
                    "linear-gradient(90deg, #facc15, #fb923c)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Cloud Journey
              </Box>
            </Typography>
          </motion.div>

          {/* SUBTITLE */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            <Typography
              sx={{
                fontSize: {
                  xs: 14,
                  sm: 22,
                  md: 34,
                  lg: 24,
                },
                color: "#dbeafe",
                width: { lg: "100%" },
                maxWidth: { lg: "900px" },
                mx: { lg: "auto" },
                textAlign: { lg: "center" },
                fontWeight: 400,
                mb: { xs: 3, md: 5, lg: 3 },
                lineHeight: 1.6,
                px: { xs: 1, md: 0 },
              }}
            >
              Learn and Scale with Industry Experts in AWS & Linux
            </Typography>
          </motion.div>

          {/* BUTTONS */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Stack
              direction="row"
              spacing={2}
              justifyContent="center"
              alignItems="center"
              sx={{
                mb: { xs: 4, sm: 5, md: 10, lg: 5 },
                maxWidth: { lg: "600px" },
                mx: { lg: "auto" },
                position: { lg: "relative" },
                left: { lg: "100px" },
              }}
            >
              <Button
                variant="contained"
                endIcon={<FaArrowRight />}
                onClick={() => navigate("/contact")}
                sx={{
                  background:
                    "linear-gradient(110deg, #f97316, #ef4444)",
                  color: "#ffffff",
                  px: { xs: 2, md: 3 },
                  py: { xs: 0.8, md: 1.2 },
                  borderRadius: 2,
                  fontSize: { xs: 13, md: 16 },
                  fontWeight: 700,
                  textTransform: "none",
                  width: "auto",
                  minWidth: { xs: 130, sm: 190 },
                  boxShadow: "0 10px 30px rgba(249,115,22,0.25)",
                  "&:hover": {
                    background:
                      "linear-gradient(110deg, #ea580c, #dc2626)",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                Contact Us
              </Button>

              <Button
                variant="outlined"
                endIcon={<FaArrowRight />}
                onClick={() => navigate("/services")}
                sx={{
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.3)",
                  background: "rgba(255,255,255,0.10)",
                  backdropFilter: "blur(10px)",
                  px: { xs: 2, md: 3 },
                  py: { xs: 0.8, md: 1.2 },
                  borderRadius: 2,
                  fontSize: { xs: 13, md: 16 },
                  fontWeight: 700,
                  textTransform: "none",
                  width: "auto",
                  minWidth: { xs: 130, sm: 190 },
                  "&:hover": {
                    background: "rgba(255,255,255,0.2)",
                    borderColor: "#ffffff",
                  },
                }}
              >
                Explore Services
              </Button>
            </Stack>
          </motion.div>

          {/* STATISTICS */}

          <Grid
            container
            spacing={{ xs: 1, sm: 2, md: 2 }}
            sx={{ maxWidth: { lg: "1000px" }, mx: { lg: "auto" } }}
          >
            {[
              { number: "40+", label: "Students Trained" },
              { number: "50+", label: "AWS Projects" },
              { number: "98%", label: "Success Rate" },
            ].map((stat, index) => (
              <Grid size={{ xs: 4, sm: 4 }} key={stat.label}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                >
                  <Box
                    sx={{
                      textAlign: "center",
                      px: { xs: 0.2, sm: 1 },
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: {
                          xs: 20,
                          sm: 32,
                          md: 65,
                          lg: 48,
                        },
                        fontWeight: 800,
                        mb: 0.5,
                        lineHeight: 1.2,
                      }}
                    >
                      {stat.number}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: {
                          xs: 9,
                          sm: 13,
                          md: 25,
                          lg: 16,
                        },
                        color: "#bfdbfe",
                        lineHeight: 1.3,
                        whiteSpace: "normal",
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ABOUT SECTION */}

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 11 } }}>
        <Grid container spacing={{ xs: 4, md: 7 }} alignItems="center">
          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* TEMPORARY AWS FUSION IMAGE */}

             <Box
  sx={{
    width: "100%",
    maxWidth: 550,
    mx: "auto",
    borderRadius: 4,
    overflow: "hidden",
    boxShadow: "0 15px 40px rgba(37, 99, 235, 0.2)",
  }}
>
  <Box
    component="img"
    src="/aws.png"
    alt="AWS Fusion Cloud Technology"
    sx={{
      width: "100%",
      height: { xs: 250, sm: 320, md: 380 },
      objectFit: "cover",
      display: "block",
    }}
  />
</Box>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Typography
              sx={{
                color: "#2563eb",
                fontWeight: 800,
                mb: 2,
                letterSpacing: 2,
              }}
            >
              ABOUT AWS FUSION
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: "#111827",
                mb: 3,
                fontSize: { xs: 27, sm: 34, md: 42 },
                lineHeight: 1.3,
              }}
            >
              Building Skills. Creating Opportunities.
            </Typography>

            <Typography
              sx={{
                color: "#64748b",
                lineHeight: 1.9,
                fontSize: { xs: 14, md: 16 },
                mb: 3,
              }}
            >
              AWS Fusion is focused on cloud computing, AWS solutions,
              Linux system administration and professional technical
              training. We aim to help individuals and organizations
              develop practical skills for the digital world.
            </Typography>

            <Stack spacing={2} mb={4}>
              {[
                "Industry-focused technical training",
                "Practical learning and project experience",
                "Career guidance and mentorship",
              ].map((item) => (
                <Stack
                  key={item}
                  direction="row"
                  spacing={1.5}
                  alignItems="flex-start"
                >
                  <Box sx={{ pt: 0.4, flexShrink: 0 }}>
                    <FaCheckCircle color="#2563eb" />
                  </Box>

                  <Typography
                    color="#374151"
                    fontSize={{ xs: 14, md: 16 }}
                  >
                    {item}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            <Button
              variant="contained"
              onClick={() => navigate("/about")}
              endIcon={<FaArrowRight />}
              sx={{
                backgroundColor: "#2563eb",
                px: 3,
                py: 1.5,
                textTransform: "none",
                fontWeight: 700,
                mt: 3,
                borderRadius: 2,
                "&:hover": {
                  backgroundColor: "#1d4ed8",
                },
              }}
            >
              Know More About Us
            </Button>
          </Grid>
        </Grid>
      </Container>

      {/* SERVICES SECTION */}

      <Box
        sx={{
          backgroundColor: "#f8fafc",
          py: { xs: 6, md: 11 },
        }}
      >
        <Container maxWidth="lg">
          <SectionHeading
            label="WHAT WE OFFER"
            title="Our Services"
            description="Explore our technology services and training solutions designed to support your professional growth."
          />

          <Grid container spacing={3}>
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Grid
                  size={{ xs: 12, sm: 6, md: 4 }}
                  key={service.title}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ y: -8 }}
                    style={{ height: "100%" }}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 3, md: 4 },
                        height: "100%",
                        minHeight: { xs: "auto", md: 255 },
                        borderRadius: 3,
                        border: "1px solid #e5e7eb",
                        transition: "0.3s",
                        "&:hover": {
                          boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
                          borderColor: service.color,
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: 2,
                          background: `${service.color}18`,
                          color: service.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 29,
                          mb: 3,
                        }}
                      >
                        <Icon />
                      </Box>

                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 800,
                          color: "#111827",
                          mb: 2,
                        }}
                      >
                        {service.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#64748b",
                          lineHeight: 1.8,
                          mb: 2,
                          fontSize: 14,
                        }}
                      >
                        {service.description}
                      </Typography>

                      <Button
                        onClick={() => navigate("/services")}
                        endIcon={<FaArrowRight />}
                        sx={{
                          color: service.color,
                          fontWeight: 800,
                          textTransform: "none",
                          p: 0,
                        }}
                      >
                        Learn More
                      </Button>
                    </Paper>
                  </motion.div>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* WHY CHOOSE US */}

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 11 } }}>
        <SectionHeading
          label="WHY AWS FUSION"
          title="Why Choose Us?"
          description="We focus on practical knowledge, professional guidance and continuous learning."
        />

        <Grid container spacing={3}>
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <Grid
                size={{ xs: 12, sm: 6, md: 3 }}
                key={reason.title}
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  style={{ height: "100%" }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      height: "100%",
                      minHeight: { xs: "auto", md: 230 },
                      textAlign: "center",
                      border: "1px solid #e5e7eb",
                      borderRadius: 3,
                      transition: "0.3s",
                      "&:hover": {
                        boxShadow: 4,
                      },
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
                      <Icon />
                    </Box>

                    <Typography
                      variant="h6"
                      fontWeight={800}
                      mb={2}
                      color="#111827"
                    >
                      {reason.title}
                    </Typography>

                    <Typography
                      color="#64748b"
                      lineHeight={1.8}
                      fontSize={14}
                    >
                      {reason.description}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>
      </Container>

      {/* TRAINING PROGRAMS */}

      <Box
        sx={{
          backgroundColor: "#f8fafc",
          py: { xs: 6, md: 11 },
        }}
      >
        <Container maxWidth="lg">
          <SectionHeading
            label="LEARN WITH US"
            title="Our Training Programs"
            description="Develop in-demand technical skills through our professional training programs."
          />

          <Grid container spacing={3}>
            {programs.map((program, index) => {
              const Icon = program.icon;

              return (
                <Grid
                  size={{ xs: 12, md: 4 }}
                  key={program.title}
                >
                  <motion.div
                    whileHover={{ y: -7 }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    style={{ height: "100%" }}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 3, md: 4 },
                        borderRadius: 3,
                        height: "100%",
                        minHeight: { xs: "auto", md: 270 },
                        border: "1px solid #e5e7eb",
                        transition: "0.3s",
                        "&:hover": {
                          boxShadow: 4,
                        },
                      }}
                    >
                      <Icon
                        style={{
                          fontSize: 45,
                          color: program.color,
                          marginBottom: 20,
                        }}
                      />

                      <Typography
                        variant="h5"
                        fontWeight={800}
                        mb={2}
                        color="#111827"
                        sx={{ fontSize: { xs: 21, md: 23 } }}
                      >
                        {program.title}
                      </Typography>

                      <Typography
                        color="#64748b"
                        lineHeight={1.8}
                        mb={3}
                        fontSize={14}
                      >
                        {program.description}
                      </Typography>

                      <Button
                        onClick={() => navigate("/contact")}
                        endIcon={<FaArrowRight />}
                        sx={{
                          color: program.color,
                          fontWeight: 800,
                          textTransform: "none",
                          p: 0,
                        }}
                      >
                        Enquire Now
                      </Button>
                    </Paper>
                  </motion.div>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

{/* Gallery Section */}

<Box
  component="section"
  sx={{
    py: { xs: 6, md: 9 },
    background: "#eff6ff",
  }}
>
  <Container maxWidth="lg">

    <Box textAlign="center" mb={5}>
      <Typography
        sx={{
          color: "#2563eb",
          fontWeight: 700,
          fontSize: "14px",
          letterSpacing: 2,
          mb: 1,
        }}
      >
        OUR GALLERY
      </Typography>

      <Typography
        variant="h3"
        sx={{
          fontWeight: 800,
          color: "#0f172a",
          fontSize: { xs: "28px", md: "38px" },
          mb: 2,
        }}
      >
        Explore Our <Box component="span" sx={{ color: "#2563eb" }}>Gallery</Box>
      </Typography>

      <Typography
        sx={{
          color: "#64748b",
          maxWidth: 600,
          mx: "auto",
          fontSize: "15px",
        }}
      >
        Take a look at our work, projects, events and memorable moments.
      </Typography>
    </Box>

    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr 1fr",
          md: "repeat(3, 1fr)",
        },
        gap: { xs: 1.5, md: 2.5 },
      }}
    >
      {[
        "/gallery/AWSimage.png",
        "/gallery/AWSimage.png",
        "/gallery/AWSimage.png",
        "/gallery/AWSimage.png",
        "/gallery/AWSimage.png",
        "/gallery/AWSimage.png",
      ].map((image, index) => (
        <Box
          key={index}
          component={motion.div}
          whileHover={{ scale: 1.03 }}
          sx={{
            height: { xs: 150, sm: 220, md: 250 },
            overflow: "hidden",
            borderRadius: 3,
            boxShadow: "0 8px 25px rgba(15,23,42,0.10)",
          }}
        >
          <Box
            component="img"
            src={image}
            alt={`AWS Fusion Gallery ${index + 1}`}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transition: "0.4s",
              "&:hover": {
                transform: "scale(1.08)",
              },
            }}
          />
        </Box>
      ))}
    </Box>

    <Box textAlign="center" mt={5}>
      <Button
        component={Link}
        to="/gallery"
        variant="contained"
        endIcon={<ArrowUpRight />}
        sx={{
          px: 4,
          py: 1.5,
          mt:5,
          borderRadius: 3,
          textTransform: "none",
          fontWeight: 700,
          background: "linear-gradient(135deg, #2563eb, #7c3aed)",
          "&:hover": {
            background: "linear-gradient(135deg, #1d4ed8, #6d28d9)",
          },
        }}
      >
        View All Gallery
      </Button>
    </Box>

  </Container>
</Box>














      {/* FINAL CTA */}

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Box
          sx={{
            textAlign: "center",
            p: { xs: 3, sm: 5, md: 8 },
            borderRadius: { xs: 3, md: 5 },
            background:
            "linear-gradient(115deg, #1e3a8a 0%, #1d4ed8 55%, #3b82f6 100%)",
          
            color: "#ffffff",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <FaCloud
            style={{
              position: "absolute",
              right: 20,
              top: 15,
              fontSize: 100,
              opacity: 0.08,
            }}
          />

          <Typography
            variant="h3"
            sx={{
              fontWeight: 900,
              mb: 2,
              fontSize: { xs: 25, sm: 34, md: 43 },
              position: "relative",
            }}
          >
            Ready to Start Your Cloud Journey?
          </Typography>

          <Typography
            sx={{
              color: "#dbeafe",
              fontSize: { xs: 14, md: 17 },
              maxWidth: 650,
              mx: "auto",
              lineHeight: 1.8,
              mb: 4,
            }}
          >
            Take the next step towards building your technical
            skills and exploring new opportunities with AWS Fusion.
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/contact")}
            endIcon={<FaArrowRight />}
            sx={{
              backgroundColor: "#ffffff",
              color: "#1d4ed8",
              px: 4,
              py: 1.6,
              borderRadius: 2,
              fontSize: 16,
              fontWeight: 800,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#dbeafe",
                transform: "translateY(-3px)",
              },
              transition: "0.3s",
            }}
          >
            Get In Touch
          </Button>
        </Box>
      </Container>

      {/* FAQ SECTION */}

      <Box
        id="faq"
        sx={{
          py: { xs: 6, md: 12 },
          background:
            "linear-gradient(120deg, #eff6ff, #f5f3ff)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="md">
          {/* FAQ HEADING */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Box textAlign="center" mb={{ xs: 4, md: 7 }}>
              <Typography
                sx={{
                  color: "#2563eb",
                  fontWeight: 800,
                  letterSpacing: 2,
                  mb: 2,
                  fontSize: 14,
                }}
              >
                GOT QUESTIONS?
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  color: "#111827",
                  fontWeight: 900,
                  fontSize: { xs: 26, sm: 34, md: 43 },
                  mb: 2,
                }}
              >
                Frequently Asked Questions
              </Typography>

              <Box
                sx={{
                  width: 90,
                  height: 4,
                  borderRadius: 5,
                  mx: "auto",
                  mb: 3,
                  background:
                    "linear-gradient(90deg, #3b82f6, #a78bfa)",
                }}
              />

              <Typography
                sx={{
                  color: "#64748b",
                  fontSize: { xs: 14, md: 17 },
                  lineHeight: 1.8,
                  px: 1,
                }}
              >
                Find answers to common questions about our
                AWS, Linux and professional training programs.
              </Typography>
            </Box>
          </motion.div>

          {/* FAQ ACCORDION */}

          <Stack spacing={2}>
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #dbeafe",
                    borderRadius: 3,
                    overflow: "hidden",
                    transition: "0.3s",
                    "&:hover": {
                      borderColor: "#93c5fd",
                      boxShadow:
                        "0 8px 25px rgba(37,99,235,0.08)",
                    },
                  }}
                >
                  {/* QUESTION */}

                  <Box
                    component="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={openFAQ === index}
                    aria-controls={`faq-answer-${index}`}
                    sx={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      textAlign: "left",
                      border: "none",
                      cursor: "pointer",
                      background: "transparent",
                      px: { xs: 2, sm: 3, md: 3.5 },
                      py: { xs: 2.5, md: 3 },
                      gap: 2,
                    }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        color: "#111827",
                        fontSize: { xs: 13, sm: 16, md: 18 },
                        fontWeight: 700,
                        lineHeight: 1.6,
                      }}
                    >
                      {faq.question}
                    </Typography>

                    <Box
                      sx={{
                        minWidth: 35,
                        height: 35,
                        borderRadius: "50%",
                        flexShrink: 0,
                        backgroundColor:
                          openFAQ === index
                            ? "#2563eb"
                            : "#eff6ff",
                        color:
                          openFAQ === index ? "#ffffff" : "#2563eb",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {openFAQ === index ? (
                        <FiMinus size={20} />
                      ) : (
                        <FiPlus size={20} />
                      )}
                    </Box>
                  </Box>

                  {/* ANSWER */}

                  <AnimatePresence initial={false}>
                    {openFAQ === index && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ overflow: "hidden" }}
                      >
                        <Box
                          sx={{
                            px: { xs: 2.5, md: 3.5 },
                            pb: 3,
                          }}
                        >
                          <Box
                            sx={{
                              height: 1,
                              background:
                                "linear-gradient(90deg, #2563eb, #7c3aed)",
                              mb: 2.5,
                            }}
                          />

                          <Typography
                            sx={{
                              color: "#64748b",
                              fontSize: { xs: 13, md: 15 },
                              lineHeight: 1.9,
                            }}
                          >
                            {faq.answer}
                          </Typography>
                        </Box>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Paper>
              </motion.div>
            ))}
          </Stack>

          {/* FAQ CONTACT BUTTON */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Box textAlign="center" mt={7}>
              <Typography
                sx={{
                  color: "#64748b",
                  fontSize: { xs: 15, md: 18 },
                  mb: 3,
                }}
              >
                Still have questions? We're here to help!
              </Typography>

              <Button
                variant="contained"
                endIcon={<FaArrowRight />}
                onClick={() => navigate("/contact")}
                sx={{
                  px: 5,
                  py: 1.7,
                  borderRadius: 8,
                  fontSize: 16,
                  fontWeight: 800,
                  textTransform: "none",
                  background:
                    "linear-gradient(90deg, #2563eb, #7c3aed)",
                  "&:hover": {
                    background:
                      "linear-gradient(90deg, #1d4ed8, #6d28d9)",
                    transform: "translateY(-3px)",
                  },
                  transition: "0.3s",
                }}
              >
                Get in Touch
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;