import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Chip,
  Stack,
} from "@mui/material";

import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaCalendarAlt,
  FaClock,
  FaCloud,
  FaLaptopCode,
  FaShieldAlt,
  FaServer,
  FaBookOpen,
  FaRocket,
  FaCode,
  FaLightbulb,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

const blogPosts = [
  {
    id: 1,
    category: "AWS Cloud",
    title: "Introduction to AWS Cloud Computing",
    description:
      "Explore the basics of Amazon Web Services and understand how cloud computing helps businesses build scalable and reliable applications.",
    date: "November 10, 2026",
    readTime: "5 min read",
    icon: <FaCloud />,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900",
  },
  {
    id: 2,
    category: "Linux",
    title: "Why Linux is Important for Cloud Computing",
    description:
      "Learn why Linux is widely used in cloud environments and discover its importance in server management and administration.",
    date: "November 12, 2026",
    readTime: "6 min read",
    icon: <FaServer />,
    image:
      "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=900",
  },
  {
    id: 3,
    category: "DevOps",
    title: "Understanding DevOps and CI/CD Pipelines",
    description:
      "Discover how DevOps practices improve software development through automation, collaboration and continuous delivery.",
    date: "November 15, 2026",
    readTime: "7 min read",
    icon: <FaLaptopCode />,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
  },
  {
    id: 4,
    category: "Cloud Security",
    title: "Best Practices for AWS Cloud Security",
    description:
      "Understand essential cloud security practices including IAM, access control, encryption and infrastructure monitoring.",
    date: "November 18, 2026",
    readTime: "6 min read",
    icon: <FaShieldAlt />,
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900",
  },
  {
    id: 5,
    category: "Learning",
    title: "How to Start Your Career in Cloud Computing",
    description:
      "A beginner-friendly guide to learning cloud technologies, developing practical skills and preparing for a cloud career.",
    date: "November 20, 2026",
    readTime: "5 min read",
    icon: <FaBookOpen />,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
  },
  {
    id: 6,
    category: "AWS Cloud",
    title: "Getting Started with AWS EC2 and S3",
    description:
      "Learn about two popular AWS services and understand how EC2 and S3 are used in cloud infrastructure.",
    date: "November 22, 2026",
    readTime: "8 min read",
    icon: <FaCloud />,
    image:
      "https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=900",
  },
];

function Blog() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        bgcolor: "#f8fafc",
        overflow: "hidden",
      }}
    >
      {/* HERO SECTION */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
         background:
            "linear-gradient(115deg, #1e3a8a 0%, #1d4ed8 55%, #3b82f6 100%)",
          
          color: "#fff",
          pt: { xs: 13, sm: 15, md: 17 },
          pb: { xs: 10, md: 13 },
        }}
      >
        {/* Background Effects */}
        <Box
          sx={{
            position: "absolute",
            width: { xs: 250, md: 450 },
            height: { xs: 250, md: 450 },
            borderRadius: "50%",
            background: "rgba(14,165,233,0.16)",
            filter: "blur(90px)",
            top: -150,
            right: -100,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "rgba(124,58,237,0.15)",
            filter: "blur(100px)",
            bottom: -180,
            left: -100,
          }}
        />

        <Container
          maxWidth="lg"
          sx={{
            position: "relative",
            zIndex: 2,
          }}
        >
          <Grid
            container
            spacing={4}
            alignItems="center"
          >
            {/* Hero Text */}
            <Grid size={{ xs: 12, md: 7 }}>
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Chip
                  icon={<FaLightbulb />}
                  label="AWS FUSION INSIGHTS"
                  sx={{
                    mb: 3,
                    mt: 2,
                    px: 1,
                    py: 2.2,
                    borderRadius: 2,
                    color: "#7dd3fc",
                    bgcolor: "rgba(56,189,248,0.12)",
                    border: "1px solid rgba(56,189,248,0.3)",
                    fontWeight: 800,
                    letterSpacing: 1.5,
                    "& .MuiChip-icon": {
                      color: "#38bdf8",
                    },
                  }}
                />

                <Typography
                  variant="h1"
                  sx={{
                    fontSize: {
                      xs: "38px",
                      sm: "52px",
                      md: "64px",
                    },
                    fontWeight: 900,
                    lineHeight: 1.12,
                    letterSpacing: "-2px",
                    mb: 3,
                  }}
                >
                  Explore Ideas.
                  <br />
                  <Box
                    component="span"
                    sx={{
                      background:
                        "linear-gradient(90deg, #38bdf8, #a78bfa)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Discover What's Next.
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    color: "#cbd5e1",
                    fontSize: {
                      xs: "15px",
                      sm: "17px",
                      md: "18px",
                    },
                    lineHeight: 1.9,
                    maxWidth: 650,
                    mb: 4,
                  }}
                >
                  Explore the latest insights, tutorials and knowledge
                  about AWS Cloud, Linux, DevOps and emerging technologies.
                </Typography>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                >
                  <Button
                    variant="contained"
                    endIcon={<FaArrowRight />}
                    onClick={() =>
                      document
                        .getElementById("blog-posts")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    sx={{
                      px: 3.5,
                      py: 1.5,
                      borderRadius: 2.5,
                      fontWeight: 800,
                      textTransform: "none",
                      fontSize: 15,
                      color: "#082f49",
                      background:
                        "linear-gradient(90deg, #38bdf8, #818cf8)",
                      "&:hover": {
                        background:
                          "linear-gradient(90deg, #7dd3fc, #a5b4fc)",
                        transform: "translateY(-3px)",
                      },
                    }}
                  >
                    Explore Articles
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={() => navigate("/contact")}
                    sx={{
                      px: 3.5,
                      py: 1.5,
                      borderRadius: 2.5,
                      color: "#fff",
                      borderColor: "rgba(255,255,255,0.35)",
                      fontWeight: 700,
                      textTransform: "none",
                      "&:hover": {
                        borderColor: "#38bdf8",
                        bgcolor: "rgba(56,189,248,0.1)",
                      },
                    }}
                  >
                    Get in Touch
                  </Button>
                </Stack>
              </motion.div>
            </Grid>

            {/* Hero Visual */}
            <Grid size={{ xs: 12, md: 5 }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9 }}
              >
                <Box
                  sx={{
                    position: "relative",
                    maxWidth: 440,
                    mx: "auto",
                    mt: { xs: 3, md: 0 },
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      inset: -15,
                      borderRadius: 6,
                      background:
                        "linear-gradient(135deg, #38bdf8, #8b5cf6)",
                      opacity: 0.2,
                      filter: "blur(35px)",
                    }}
                  />

                  <Paper
                    elevation={0}
                    sx={{
                      position: "relative",
                      p: { xs: 3, sm: 4 },
                      borderRadius: 5,
                      background: "rgba(15,35,65,0.8)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid rgba(125,211,252,0.25)",
                      color: "#fff",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mb: 4,
                      }}
                    >
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 3,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: "rgba(56,189,248,0.15)",
                          color: "#38bdf8",
                          fontSize: 23,
                        }}
                      >
                        <FaCode />
                      </Box>

                      <Chip
                        label="TECH INSIGHTS"
                        size="small"
                        sx={{
                          color: "#7dd3fc",
                          bgcolor: "rgba(56,189,248,0.12)",
                          fontWeight: 700,
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontSize: 26,
                        fontWeight: 800,
                        mb: 1.5,
                      }}
                    >
                      Learn. Build. Innovate.
                    </Typography>

                    <Typography
                      sx={{
                        color: "#cbd5e1",
                        lineHeight: 1.8,
                        fontSize: 14,
                        mb: 3,
                      }}
                    >
                      Knowledge is the foundation of innovation.
                      Explore technology and build skills for tomorrow.
                    </Typography>

                    <Stack spacing={2}>
                      {[
                        {
                          icon: <FaCloud />,
                          title: "Cloud Technology",
                        },
                        {
                          icon: <FaLaptopCode />,
                          title: "Modern Development",
                        },
                        {
                          icon: <FaRocket />,
                          title: "Career Development",
                        },
                      ].map((item) => (
                        <Stack
                          key={item.title}
                          direction="row"
                          spacing={1.5}
                          alignItems="center"
                        >
                          <Box
                            sx={{
                              width: 35,
                              height: 35,
                              borderRadius: 2,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "#38bdf8",
                              bgcolor: "rgba(56,189,248,0.12)",
                            }}
                          >
                            {item.icon}
                          </Box>

                          <Typography
                            sx={{
                              color: "#e2e8f0",
                              fontWeight: 600,
                              fontSize: 14,
                            }}
                          >
                            {item.title}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Paper>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* INTRODUCTION */}
      <Container
        maxWidth="lg"
        sx={{
          py: { xs: 7, md: 9 },
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            maxWidth: 780,
            mx: "auto",
          }}
        >
          <Typography
            sx={{
              color: "#0284c7",
              fontWeight: 800,
              letterSpacing: 2,
              fontSize: 13,
              mb: 2,
            }}
          >
            KNOWLEDGE HUB
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 900,
              color: "#0f172a",
              fontSize: {
                xs: "29px",
                sm: "36px",
                md: "43px",
              },
              mb: 2,
            }}
          >
            Explore Our Latest Blogs
          </Typography>

          <Typography
            sx={{
              color: "#64748b",
              lineHeight: 1.9,
              fontSize: { xs: 14, md: 16 },
            }}
          >
            Stay updated with technology trends, practical guides and
            educational resources designed to help you grow your technical
            knowledge.
          </Typography>

          <Box
            sx={{
              width: 65,
              height: 4,
              borderRadius: 5,
              background:
                "linear-gradient(90deg, #0284c7, #8b5cf6)",
              mx: "auto",
              mt: 3,
            }}
          />
        </Box>
      </Container>

      {/* BLOG CARDS */}
      <Box
        id="blog-posts"
        sx={{
          pb: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={3.5}>
            {blogPosts.map((post, index) => (
              <Grid
                size={{ xs: 12, sm: 6, md: 4 }}
                key={post.id}
              >
                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                  }}
                  style={{ height: "100%" }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      height: "100%",
                      overflow: "hidden",
                      borderRadius: 4,
                      bgcolor: "#fff",
                      border: "1px solid #e2e8f0",
                      display: "flex",
                      flexDirection: "column",
                      transition: "all 0.35s ease",
                      "&:hover": {
                        transform: "translateY(-9px)",
                        boxShadow:
                          "0 20px 45px rgba(15,23,42,0.12)",
                        borderColor: "#7dd3fc",
                        "& .blog-image": {
                          transform: "scale(1.07)",
                        },
                        "& .read-more": {
                          color: "#0284c7",
                        },
                      },
                    }}
                  >
                    {/* IMAGE */}
                    <Box
                      sx={{
                        height: { xs: 205, md: 215 },
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
                      <Box
                        component="img"
                        className="blog-image"
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.6s ease",
                        }}
                      />

                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(to top, rgba(2,6,23,0.65), transparent 65%)",
                        }}
                      />

                      <Chip
                        icon={post.icon}
                        label={post.category}
                        sx={{
                          position: "absolute",
                          top: 16,
                          left: 16,
                          bgcolor: "rgba(255,255,255,0.94)",
                          color: "#0369a1",
                          fontWeight: 800,
                          fontSize: 12,
                          backdropFilter: "blur(10px)",
                          "& .MuiChip-icon": {
                            color: "#0284c7",
                          },
                        }}
                      />

                      <Typography
                        sx={{
                          position: "absolute",
                          bottom: 15,
                          right: 18,
                          color: "#fff",
                          fontWeight: 800,
                          fontSize: 13,
                        }}
                      >
                        ARTICLE 0{post.id}
                      </Typography>
                    </Box>

                    {/* CONTENT */}
                    <Box
                      sx={{
                        p: { xs: 2.5, md: 3 },
                        display: "flex",
                        flexDirection: "column",
                        flexGrow: 1,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 800,
                          color: "#0f172a",
                          fontSize: {
                            xs: "18px",
                            md: "19px",
                          },
                          lineHeight: 1.45,
                          mb: 1.5,
                          minHeight: 55,
                        }}
                      >
                        {post.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#64748b",
                          fontSize: 13.5,
                          lineHeight: 1.85,
                          mb: 3,
                          flexGrow: 1,
                        }}
                      >
                        {post.description}
                      </Typography>

                      {/* META */}
                      <Box
                        sx={{
                          borderTop: "1px solid #e2e8f0",
                          pt: 2,
                          mb: 2.5,
                        }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          flexWrap="wrap"
                          gap={1}
                        >
                          <Stack
                            direction="row"
                            spacing={0.8}
                            alignItems="center"
                          >
                            <FaCalendarAlt
                              color="#0284c7"
                              size={12}
                            />

                            <Typography
                              sx={{
                                fontSize: 11,
                                color: "#64748b",
                              }}
                            >
                              {post.date}
                            </Typography>
                          </Stack>

                          <Stack
                            direction="row"
                            spacing={0.8}
                            alignItems="center"
                          >
                            <FaClock
                              color="#0284c7"
                              size={12}
                            />

                            <Typography
                              sx={{
                                fontSize: 11,
                                color: "#64748b",
                              }}
                            >
                              {post.readTime}
                            </Typography>
                          </Stack>
                        </Stack>
                      </Box>

                      {/* READ MORE */}
                      <Button
                        fullWidth
                        variant="outlined"
                        endIcon={<FaArrowRight />}
                        className="read-more"
onClick={() => navigate(`/blog/${post.id}`)}
                        sx={{
                          borderRadius: 2.5,
                          py: 1.2,
                          fontWeight: 800,
                          fontSize: 13,
                          textTransform: "none",
                          borderColor: "#bae6fd",
                          color: "#0369a1",
                          transition: "all 0.3s",
                          "&:hover": {
                            bgcolor: "#0284c7",
                            color: "#fff",
                            borderColor: "#0284c7",
                          },
                        }}
                      >
                        Read More
                      </Button>
                    </Box>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FINAL CTA */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(115deg, #1e3a8a 0%, #1d4ed8 55%, #3b82f6 100%)",
          
          py: { xs: 8, md: 11 },
          textAlign: "center",
          color: "#fff",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            bgcolor: "rgba(56,189,248,0.13)",
            filter: "blur(90px)",
            top: -150,
            left: "10%",
          }}
        />

        <Container
          maxWidth="md"
          sx={{
            position: "relative",
            zIndex: 1,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Box
              sx={{
                width: 65,
                height: 65,
                mx: "auto",
                mb: 3,
                borderRadius: 3,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                color: "#7dd3fc",
 background:
            "linear-gradient(115deg, #1e3a8a 0%, #1d4ed8 55%, #3b82f6 100%)",
                          border: "1px solid rgba(56,189,248,0.3)",
              }}
            >
              <FaRocket />
            </Box>

            <Typography
              variant="h3"
              sx={{
                fontWeight: 900,
                fontSize: {
                  xs: "29px",
                  sm: "36px",
                  md: "44px",
                },
                mb: 2,
              }}
            >
              Want to Learn More?
            </Typography>

            <Typography
              sx={{
                color: "#cbd5e1",
                lineHeight: 1.9,
                fontSize: { xs: 14, md: 16 },
                maxWidth: 650,
                mx: "auto",
                mb: 4,
              }}
            >
              Connect with AWS Fusion to explore cloud technologies,
              training programs and professional learning opportunities.
            </Typography>

            <Button
              variant="contained"
              endIcon={<FaArrowRight />}
              onClick={() => navigate("/contact")}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2.5,
                fontWeight: 800,
                textTransform: "none",
                color: "#082f49",
                bgcolor: "#38bdf8",
                "&:hover": {
                  bgcolor: "#7dd3fc",
                  transform: "translateY(-3px)",
                  boxShadow: "0 10px 25px rgba(56,189,248,0.25)",
                },
              }}
            >
              Contact Us
            </Button>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
}

export default Blog;