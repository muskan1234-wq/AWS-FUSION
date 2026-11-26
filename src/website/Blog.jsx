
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
    <Box sx={{ bgcolor: "#f8fafc", overflow: "hidden" }}>

      {/* HERO SECTION */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #071b3a, #075985)",
          color: "white",
          py: { xs: 9, md: 12 },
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
              label="AWS FUSION BLOG"
              sx={{
                bgcolor: "rgba(255,255,255,0.15)",
                color: "white",
                fontWeight: 700,
                mb: 3,
                mt:6,
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2.4rem", md: "3.7rem" },
                mb: 3,
              }}
            >
              Insights, Ideas & Innovation
            </Typography>

            <Typography
              sx={{
                color: "#dbeafe",
                fontSize: { xs: "1rem", md: "1.2rem" },
                lineHeight: 1.8,
                maxWidth: 750,
                mx: "auto",
              }}
            >
              Explore the latest insights, tutorials and knowledge about AWS
              Cloud, Linux, DevOps and emerging technologies.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* INTRODUCTION */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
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
              mb: 2,
            }}
          >
            Explore Our Latest Blogs
          </Typography>

          <Typography sx={{ color: "#64748b", lineHeight: 1.8 }}>
            Stay updated with technology trends, practical guides and
            educational resources designed to help you grow your technical
            knowledge.
          </Typography>
        </Box>
      </Container>

      {/* BLOG CARDS */}
      <Container maxWidth="lg" sx={{ pb: { xs: 7, md: 10 } }}>
        <Grid container spacing={4}>
          {blogPosts.map((post, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={post.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                style={{ height: "100%" }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    height: "100%",
                    overflow: "hidden",
                    borderRadius: 3,
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    flexDirection: "column",
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateY(-7px)",
                      boxShadow: "0 15px 35px rgba(0,0,0,0.09)",
                    },
                  }}
                >
                  {/* BLOG IMAGE */}
                  <Box
                    component="img"
                    src={post.image}
                    alt={post.title}
                    sx={{
                      width: "100%",
                      height: 220,
                      objectFit: "cover",
                    }}
                  />

                  {/* BLOG CONTENT */}
                  <Box
                    sx={{
                      p: 3,
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={2}
                    >
                      <Chip
                        icon={post.icon}
                        label={post.category}
                        size="small"
                        sx={{
                          bgcolor: "#e0f2fe",
                          color: "#0369a1",
                          fontWeight: 600,
                        }}
                      />
                    </Stack>

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: "#0f172a",
                        mb: 2,
                        lineHeight: 1.4,
                      }}
                    >
                      {post.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#64748b",
                        lineHeight: 1.8,
                        fontSize: 14,
                        mb: 3,
                        flexGrow: 1,
                      }}
                    >
                      {post.description}
                    </Typography>

                    <DividerLine />

                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mb: 2 }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <FaCalendarAlt color="#0284c7" size={13} />
                        <Typography fontSize={12} color="#64748b">
                          {post.date}
                        </Typography>
                      </Stack>

                      <Stack direction="row" spacing={1} alignItems="center">
                        <FaClock color="#0284c7" size={13} />
                        <Typography fontSize={12} color="#64748b">
                          {post.readTime}
                        </Typography>
                      </Stack>
                    </Stack>

                    <Button
                      fullWidth
                      variant="outlined"
                      endIcon={<FaArrowRight />}
                      onClick={() => navigate("/contact")}
                      sx={{
                        borderRadius: 2,
                        py: 1,
                        fontWeight: 700,
                        borderColor: "#0284c7",
                        color: "#0284c7",
                        "&:hover": {
                          bgcolor: "#0284c7",
                          color: "white",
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

      {/* NEWSLETTER / CTA */}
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
              fontSize: { xs: "2rem", md: "2.7rem" },
              mb: 2,
            }}
          >
            Want to Learn More?
          </Typography>

          <Typography
            sx={{
              color: "#dbeafe",
              lineHeight: 1.8,
              mb: 4,
            }}
          >
            Connect with AWS Fusion to explore cloud technologies, training
            programs and professional learning opportunities.
          </Typography>

          <Button
            variant="contained"
            endIcon={<FaArrowRight />}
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

function DividerLine() {
  return (
    <Box
      sx={{
        height: "1px",
        bgcolor: "#e2e8f0",
        width: "100%",
        mb: 2,
      }}
    />
  );
}

export default Blog;
