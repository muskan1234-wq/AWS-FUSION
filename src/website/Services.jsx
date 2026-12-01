import React from "react";

import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
} from "@mui/material";

import {
  Cloud,
  Terminal,
  Security,
  Settings,
  School,
  Groups,
  ArrowForward,
} from "@mui/icons-material";

const services = [
  {
    icon: Cloud,
    title: "AWS Cloud Solutions",
    description:
      "Deploy scalable and secure AWS infrastructures with best practices and cost optimization.",
    features: [
      "EC2 & Auto Scaling",
      "S3 For Storage",
      "RDS For Database",
      "SNS & KMS",
    ],
    color: "#ff650c",
    titleColor: "#0c0c0e",
    background: "#fff2e2",
  },
  {
    icon: Terminal,
    title: "Linux System Administration",
    description:
      "Optimize and manage your Linux environments with advanced system administration skills.",
    features: [
      "Linux Architecture",
      "Permission & User Management",
      "Process Management",
      "Network Administration",
    ],
    color: "#3478f6",
    titleColor: "#111827",
    background: "#e7f1ff",
  },
  {
    icon: Security,
    title: "Cloud Security",
    description:
      "Protect your cloud workloads with robust security strategies and compliance frameworks.",
    features: [
      "IAM & Access Control",
      "VPC Security",
      "Encryption",
      "CloudWatch",
    ],
    color: "#ef3338",
    titleColor: "#111827",
    background: "#ffebeb",
  },
  {
    icon: Settings,
    title: "DevOps Consulting",
    description:
      "Build efficient development workflows with modern DevOps tools and practices.",
    features: [
      "CI/CD Pipelines",
      "Infrastructure as Code",
      "Containerization",
      "Monitoring & Logging",
    ],
    color: "#159b72",
    titleColor: "#111827",
    background: "#e8f8f0",
  },
  {
    icon: School,
    title: "Certification",
    description:
      "Get practical training and guidance to prepare for AWS and Linux certifications.",
    features: [
      "AWS Fusion Certificate",
      "Workshop Reports",
      "Project Documentation",
      "Hands-on Labs",
    ],
    color: "#8754c7",
    titleColor: "#111827",
    background: "#f3edff",
  },
  {
    icon: Groups,
    title: "College / Corporate Training",
    description:
      "Customized technical training programs for students, teams and organizations.",
    features: [
      "Team Workshops",
      "Career Guidance",
      "Friendly Mentorship",
      "Flexible Training Modes",
    ],
    color: "#0891a8",
    titleColor: "#111827",
    background: "#e7faff",
  },
];

export default function Services() {
  const handleContact = () => {
    document.querySelector("#contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <Box
      id="services"
      sx={{
        width: "100%",
        backgroundColor: "#ffffff",
        py: { xs: 6, md: 6 },
        overflow: "hidden",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1750px",
          mx: "auto",
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        {/* SECTION HEADING */}

        <Box
          sx={{
            textAlign: "center",
            mb: { xs: 2, md: 3 },
          }}
        >
         

          <Typography
            component="h2"
            sx={{
              color: "#10294c",
              fontSize: { xs: 30, sm: 36, md: 44 },
              fontWeight: 800,
              lineHeight: 1.2,
              mb: 4,
              mt:2,
            }}
          >
            Our Services
          </Typography>

          <Typography
  component="p"
  sx={{
    color: "#64748b",
    fontSize: { xs: 14, md: 16 },
    lineHeight: 1.8,
    maxWidth: "680px",
    mx: "auto",
    fontWeight: 400,
    background: "transparent !important",
    outline: "none !important",
    boxShadow: "none !important",
    WebkitTapHighlightColor: "transparent",
    "&:focus, &:active, &:focus-visible": {
      background: "transparent !important",
      outline: "none !important",
      boxShadow: "none !important",
    },
  }}
>
  Explore our cloud solutions, technical services and
  professional training programs.
</Typography>
        </Box>

        {/* SERVICES GRID */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gap: { xs: 2.5, md: 3.5 },
            width: "100%",
            alignItems: "stretch",
          }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Box
                key={service.title}
                sx={{
                  width: "100%",
                  minWidth: 0,
                  minHeight: { xs: 0, md: "530px" },
                  boxSizing: "border-box",
                  backgroundColor: service.background,
                  border: "1px solid #e5e7eb",
                  borderRadius: "24px",
                  p: { xs: 3, md: 4 },
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease",

                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 15px 35px rgba(0,0,0,0.09)",
                  },
                }}
              >
                {/* ICON */}

                <Box
                  sx={{
                    width: { xs: 70, md: 90 },
                    height: { xs: 70, md: 90 },
                    borderRadius: "23px",
                    backgroundColor: service.color,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    mb: 3.5,
                    boxShadow: "0 9px 18px rgba(0,0,0,0.10)",
                    flexShrink: 0,
                  }}
                >
                  <Icon
                    sx={{
                      color: "#ffffff",
                      fontSize: { xs: 38, md: 48 },
                    }}
                  />
                </Box>

                {/* TITLE */}

                <Typography
                  component="h3"
                  sx={{
                    fontSize: { xs: 21, md: 28 },
                    fontWeight: 800,
                    color: service.titleColor,
                    lineHeight: 1.35,
                    mb: 2,
                  }}
                >
                  {service.title}
                </Typography>

               
{/* DESCRIPTION */}

<Typography
  component="p"
  sx={{
    fontSize: { xs: 15, md: 17 },
    fontWeight: "normal",
    color: "#000000",
    lineHeight: 1.8,
    mb: 3,
    background: "transparent !important",
    padding: "0 !important",
    marginLeft: "0 !important",
    marginRight: "0 !important",
    border: "none !important",
    borderRadius: "0 !important",
    boxShadow: "none !important",
    outline: "none !important",
    display: "block",
    WebkitTextFillColor: "#475569",
  }}
>
  {service.description}
</Typography>


                {/* FEATURES */}

                <Stack
                  spacing={1.4}
                  sx={{
                    mb: 3.5,
                    flexGrow: 1,
                  }}
                >
                  {service.features.map((feature) => (
                    <Stack
                      key={feature}
                      direction="row"
                      alignItems="center"
                      spacing={1.5}
                    >
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          minWidth: 12,
                          borderRadius: "50%",
                          backgroundColor: service.color,
                        }}
                      />

                      <Typography
                        component="span"
                        sx={{
                          fontSize: { xs: 14, md: 16 },
                          color: "#475569",
                          lineHeight: 1.5,
                        }}
                      >
                        {feature}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>

                {/* BUTTON */}

                <Button
                  onClick={handleContact}
                  fullWidth
                  endIcon={<ArrowForward />}
                  sx={{
                    backgroundColor: service.color,
                    color: "#ffffff",
                    borderRadius: "15px",
                    py: 1.6,
                    fontSize: 16,
                    fontWeight: 700,
                    textTransform: "none",
                    boxShadow: "0 8px 18px rgba(0,0,0,0.10)",

                    "&:hover": {
                      backgroundColor: service.color,
                      filter: "brightness(0.9)",
                    },
                  }}
                >
                  Learn More
                </Button>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}