import React from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Chip,
  Stack,
} from "@mui/material";

import {
  FaArrowLeft,
  FaArrowRight,
  FaCalendarAlt,
  FaClock,
} from "react-icons/fa";

const blogDetails = [
  {
    id: 1,
    category: "AWS Cloud",
    title: "Introduction to AWS Cloud Computing",
    date: "November 10, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200",
    content: [
      {
        heading: "What is Cloud Computing?",
        text: "Cloud computing allows businesses and individuals to access computing resources such as servers, storage, databases, and networking over the internet. Instead of maintaining physical infrastructure, users can access services whenever they need them.",
      },
      {
        heading: "What is AWS?",
        text: "Amazon Web Services (AWS) is a cloud computing platform that provides a wide range of services. It helps businesses build applications, store data, manage infrastructure, and scale their operations.",
      },
      {
        heading: "Benefits of AWS",
        text: "AWS offers scalability, flexibility, security, reliability, and a pay-as-you-go pricing model. These features make it useful for startups, small businesses, and large organizations.",
      },
      {
        heading: "Conclusion",
        text: "Cloud computing is transforming how businesses operate. Learning AWS is a valuable step for anyone interested in modern technology and cloud-based careers.",
      },
    ],
  },
  {
    id: 2,
    category: "Linux",
    title: "Why Linux is Important for Cloud Computing",
    date: "November 12, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1200",
    content: [
      {
        heading: "Understanding Linux",
        text: "Linux is an open-source operating system widely used in servers, cloud platforms, and development environments. It provides flexibility and control over system resources.",
      },
      {
        heading: "Linux in Cloud Computing",
        text: "Many cloud servers run on Linux because it is reliable, secure, and highly customizable. It is commonly used for hosting websites, running applications, and managing cloud infrastructure.",
      },
      {
        heading: "Important Linux Skills",
        text: "Learning Linux commands, file management, user permissions, networking, package installation, and shell scripting helps you work effectively with cloud servers.",
      },
      {
        heading: "Conclusion",
        text: "Linux is an important skill for cloud computing professionals. Understanding Linux fundamentals can help you build a strong foundation for cloud and DevOps careers.",
      },
    ],
  },
  {
    id: 3,
    category: "DevOps",
    title: "Understanding DevOps and CI/CD Pipelines",
    date: "November 15, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200",
    content: [
      {
        heading: "What is DevOps?",
        text: "DevOps is a combination of development and operations practices. It encourages collaboration between teams to build, test, and deliver software more efficiently.",
      },
      {
        heading: "Understanding CI/CD",
        text: "Continuous Integration (CI) helps developers frequently integrate code changes into a shared repository. Continuous Delivery and Continuous Deployment (CD) automate the process of preparing and releasing software.",
      },
      {
        heading: "How CI/CD Pipelines Work",
        text: "A CI/CD pipeline typically includes source code management, automated builds, testing, and deployment. These stages help teams identify problems early and deliver software consistently.",
      },
      {
        heading: "Conclusion",
        text: "DevOps and CI/CD practices improve collaboration, reduce manual work, and speed up software delivery. They are valuable skills for modern software development teams.",
      },
    ],
  },
  {
    id: 4,
    category: "Cloud Security",
    title: "Best Practices for AWS Cloud Security",
    date: "November 18, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200",
    content: [
      {
        heading: "Why Cloud Security Matters",
        text: "Cloud security protects applications, infrastructure, and sensitive information from unauthorized access, data breaches, and cyber threats.",
      },
      {
        heading: "Identity and Access Management",
        text: "AWS Identity and Access Management (IAM) helps control who can access AWS resources. Use individual accounts, strong authentication, and least-privilege permissions.",
      },
      {
        heading: "Data Protection",
        text: "Protect sensitive information by using encryption, secure storage configurations, regular backups, and appropriate access controls.",
      },
      {
        heading: "Monitoring and Security",
        text: "Regularly monitor cloud resources, review access permissions, and investigate unusual activity. Security monitoring helps identify potential risks early.",
      },
      {
        heading: "Conclusion",
        text: "Following cloud security best practices helps organizations protect their data, applications, and infrastructure while maintaining a secure AWS environment.",
      },
    ],
  },
  {
    id: 5,
    category: "Learning",
    title: "How to Start Your Career in Cloud Computing",
    date: "November 20, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",
    content: [
      {
        heading: "Start with the Basics",
        text: "Begin by understanding networking, operating systems, databases, and basic programming. These concepts create a strong foundation for learning cloud computing.",
      },
      {
        heading: "Learn Cloud Platforms",
        text: "Explore cloud platforms such as AWS and understand services related to computing, storage, networking, and security.",
      },
      {
        heading: "Develop Practical Skills",
        text: "Practice by deploying websites, creating cloud storage solutions, and working with virtual servers. Hands-on experience helps you understand how cloud services work.",
      },
      {
        heading: "Build Projects and Prepare",
        text: "Create practical projects, document your work, and build a portfolio. You can also explore beginner-level certifications to demonstrate your knowledge.",
      },
      {
        heading: "Conclusion",
        text: "A successful cloud computing career starts with strong fundamentals, consistent learning, and practical experience. Keep building projects and improving your technical skills.",
      },
    ],
  },
  {
    id: 6,
    category: "AWS Cloud",
    title: "Getting Started with AWS EC2 and S3",
    date: "November 22, 2026",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=1200",
    content: [
      {
        heading: "What is Amazon EC2?",
        text: "Amazon Elastic Compute Cloud (EC2) provides virtual servers in the cloud. You can use EC2 instances to run applications, host websites, and manage computing workloads.",
      },
      {
        heading: "What is Amazon S3?",
        text: "Amazon Simple Storage Service (S3) is an object storage service used to store and retrieve files, images, backups, and other types of data.",
      },
      {
        heading: "Understanding EC2 Instances",
        text: "EC2 instances allow you to select computing capacity according to your application requirements. You can configure operating systems, storage, networking, and security settings.",
      },
      {
        heading: "How EC2 and S3 Work Together",
        text: "EC2 and S3 can work together in cloud applications. For example, an application hosted on EC2 can store uploaded files, images, and backups in S3.",
      },
      {
        heading: "Conclusion",
        text: "EC2 and S3 are two important AWS services. Understanding how they work gives beginners a practical starting point for learning cloud infrastructure.",
      },
    ],
  },
];

function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const blog = blogDetails.find(
    (item) => String(item.id) === id
  );

  if (!blog) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          px: 2,
        }}
      >
        <Typography
          variant="h4"
          fontWeight={800}
          color="#10264b"
        >
          Blog Not Found
        </Typography>

        <Typography sx={{ mt: 1, color: "#64748b" }}>
          The blog you are looking for does not exist.
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/blog")}
          sx={{
            mt: 3,
            px: 3,
            py: 1.2,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 700,
          }}
        >
          Back to Blogs
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #07152e 0%, #f4f7fc 38%)",
        pb: 8,
      }}
    >
      {/* HERO SECTION */}
      <Box
        sx={{
          pt: { xs: 8, md: 12 },
          pb: { xs: 7, md: 9 },
          color: "#fff",
        }}
      >
        <Container maxWidth="md">
          <Button
            startIcon={<FaArrowLeft />}
            onClick={() => navigate("/blog")}
            sx={{
              color: "#fff",
              mb: 4,
              textTransform: "none",
              fontWeight: 700,
              "&:hover": {
                color: "#55d6ff",
                bgcolor: "rgba(255,255,255,0.08)",
              },
            }}
          >
            Back to Blogs
          </Button>

          <Chip
            label={blog.category}
            sx={{
              color: "#7dd3fc",
              background: "rgba(0,190,255,0.15)",
              border: "1px solid rgba(56,189,248,0.5)",
              mb: 2,
              fontWeight: 700,
            }}
          />

          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              fontSize: {
                xs: "32px",
                sm: "42px",
                md: "54px",
              },
              lineHeight: 1.2,
              mb: 3,
            }}
          >
            {blog.title}
          </Typography>

          <Stack
            direction="row"
            spacing={3}
            flexWrap="wrap"
            useFlexGap
          >
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
            >
              <FaCalendarAlt color="#55d6ff" />
              <Typography sx={{ color: "#cbd5e1" }}>
                {blog.date}
              </Typography>
            </Stack>

            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
            >
              <FaClock color="#55d6ff" />
              <Typography sx={{ color: "#cbd5e1" }}>
                {blog.readTime}
              </Typography>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* BLOG CONTENT */}
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            borderRadius: { xs: 3, md: 4 },
            overflow: "hidden",
            boxShadow: "0 15px 45px rgba(0,0,0,0.10)",
          }}
        >
          {/* BLOG IMAGE */}
          <Box
            component="img"
            src={blog.image}
            alt={blog.title}
            sx={{
              width: "100%",
              height: { xs: 230, sm: 320, md: 420 },
              objectFit: "cover",
              display: "block",
            }}
          />

          {/* ARTICLE */}
          <Box
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
            }}
          >
            <Typography
              sx={{
                color: "#475569",
                fontSize: { xs: 15, md: 17 },
                lineHeight: 1.9,
                mb: 4,
              }}
            >
              Explore this article to understand {blog.category} and
              learn important concepts, practical knowledge, and
              technology insights that can help you grow your skills.
            </Typography>

            {blog.content.map((section, index) => (
              <Box key={index} sx={{ mb: 4 }}>
                <Typography
                  variant="h5"
                  sx={{
                    color: "#10264b",
                    fontWeight: 800,
                    fontSize: { xs: 20, md: 24 },
                    mb: 1.5,
                  }}
                >
                  {section.heading}
                </Typography>

                <Typography
                  sx={{
                    color: "#596579",
                    fontSize: { xs: 14, md: 16 },
                    lineHeight: 1.95,
                  }}
                >
                  {section.text}
                </Typography>
              </Box>
            ))}

            {/* BOTTOM CTA */}
            <Box
              sx={{
                mt: 5,
                pt: 4,
                borderTop: "1px solid #e5eaf2",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  color: "#10264b",
                  fontWeight: 800,
                  mb: 1.5,
                }}
              >
                Want to Learn More?
              </Typography>

              <Typography
                sx={{
                  color: "#596579",
                  lineHeight: 1.8,
                  mb: 3,
                }}
              >
                Connect with The Penguin and take the next step in
                your cloud computing journey.
              </Typography>

              <Button
                variant="contained"
                endIcon={<FaArrowRight />}
                onClick={() => navigate("/contact")}
                sx={{
                  borderRadius: 2,
                  px: 3,
                  py: 1.3,
                  textTransform: "none",
                  fontWeight: 800,
                  background:
                    "linear-gradient(90deg, #087cf0, #00b9e8)",
                  "&:hover": {
                    background:
                      "linear-gradient(90deg, #0566c9, #009bc7)",
                  },
                }}
              >
                Contact Us
              </Button>
            </Box>
          </Box>
        </Paper>

        {/* BACK BUTTON */}
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            startIcon={<FaArrowLeft />}
            onClick={() => navigate("/blog")}
            sx={{
              color: "#075985",
              fontWeight: 800,
              textTransform: "none",
            }}
          >
            Back to All Blogs
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default BlogDetails;