import { motion } from "framer-motion";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  TextField,
  Button,
  Stack,
} from "@mui/material";

import {
  Email,
  Phone,
  LocationOn,
} from "@mui/icons-material";

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Services",
      links: [
        "AWS Cloud Solutions",
        "Linux Administration",
        "Cloud Security",
        "DevOps Consulting",
      ],
    },
    {
      title: "Training",
      links: [
        "AWS Certification",
        "Linux Professional",
        "Corporate Training",
        "Workshops",
      ],
    },
    {
      title: "Company",
      links: [
        "About Us",
        "Our Team",
        "Careers",
        "Contact",
      ],
    },
  ];

  const socialLinks = [
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/company/awsfusion/home/?viewAsMember=true",
      name: "LinkedIn",
      color: "#0A66C2",
    },
    {
      icon: FaGithub,
      href: "https://github.com/omkeo",
      name: "GitHub",
      color: "#ffffff",
    },
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/awsfusion?bqrl=MTNzN2MzdzJyazR0eA%3D%3D&utm_source=qr",
      name: "Instagram",
      color: "#E4405F",
    },
    {
      icon: FaWhatsapp,
      href: "https://web.whatsapp.com/send?phone=917030043927",
      name: "WhatsApp",
      color: "#25D366",
    },
  ];

  const getLinkPath = (name) => {
    const paths = {
      "About Us": "/about",
      "Our Team": "/team",
      Careers: "/careers",
      Contact: "/contact",
    };

    return paths[name] || "/services";
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#111827",
        color: "#ffffff",
        pt: { xs: 4, sm: 5, md: 7 },
        pb: 2,
        width: "100%",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">

        {/* TOP FOOTER */}
        <Grid container spacing={{ xs: 3, md: 5 }}>

          {/* COMPANY INFORMATION */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={2}
              mb={2}
            >
              <Box
                component="img"
                src="/AWSlogo.jpeg"
                alt="AWS Fusion"
                sx={{
                  width: { xs: 55, md: 70 },
                  height: { xs: 50, md: 60 },
                  objectFit: "contain",
                }}
              />

              <Typography
                fontWeight="bold"
                sx={{ fontSize: { xs: 21, md: 25 } }}
              >
                AWS Fusion
              </Typography>
            </Stack>

            <Typography
              sx={{
                color: "#9CA3AF",
                fontSize: { xs: 13, md: 14 },
                lineHeight: 1.8,
                mb: 3,
                maxWidth: 350,
              }}
            >
              Empowering businesses and individuals with comprehensive
              AWS and Linux training solutions.
            </Typography>

            <Stack spacing={2}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Email sx={{ color: "#60A5FA", fontSize: 19 }} />
                <Typography
                  sx={{
                    color: "#9CA3AF",
                    fontSize: { xs: 12, sm: 14 },
                    overflowWrap: "anywhere",
                  }}
                >
                  awsfusion.cloud@gmail.com
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.5} alignItems="center">
                <Phone sx={{ color: "#60A5FA", fontSize: 19 }} />
                <Typography sx={{ color: "#9CA3AF", fontSize: 13 }}>
                  +91 7030043937
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.5} alignItems="center">
                <LocationOn sx={{ color: "#60A5FA", fontSize: 19 }} />
                <Typography sx={{ color: "#9CA3AF", fontSize: 13 }}>
                  Pune, Maharashtra, India
                </Typography>
              </Stack>
            </Stack>
          </Grid>

          {/* SERVICES, TRAINING AND COMPANY */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
              {footerLinks.map((section) => (
                <Grid
                  key={section.title}
                  size={{ xs: 4, sm: 4, md: 4 }}
                >
                  <Typography
                    fontWeight="bold"
                    sx={{
                      fontSize: { xs: 14, sm: 17, md: 19 },
                      mb: { xs: 2, md: 3 },
                      whiteSpace: "nowrap",
                    }}
                  >
                    {section.title}
                  </Typography>

                  <Stack spacing={{ xs: 1.5, md: 2 }}>
                    {section.links.map((item) => (
                      <Link
                        key={item}
                        href={getLinkPath(item)}
                        underline="none"
                        sx={{
                          color: "#9CA3AF",
                          fontSize: {
                            xs: 10,
                            sm: 12,
                            md: 14,
                          },
                          lineHeight: 1.6,
                          overflowWrap: "anywhere",
                          transition: "0.3s",
                          "&:hover": {
                            color: "#ffffff",
                          },
                        }}
                      >
                        {item}
                      </Link>
                    ))}
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Grid>

        </Grid>

        {/* NEWSLETTER */}
        <Box
          sx={{
            borderTop: "1px solid #374151",
            borderBottom: "1px solid #374151",
            my: { xs: 3, md: 4 },
            py: { xs: 3, md: 3.5 },
            display: "flex",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 650,
              mx: "auto",
            }}
          >
            <Typography
              fontWeight="bold"
              sx={{
                fontSize: { xs: 20, md: 24 },
                mb: 1,
              }}
            >
              Stay Updated
            </Typography>

            <Typography
              sx={{
                color: "#9CA3AF",
                fontSize: { xs: 13, md: 14 },
                lineHeight: 1.7,
                mb: 2.5,
                px: { xs: 1, sm: 2 },
              }}
            >
              Subscribe to our newsletter for the latest AWS updates
              and training opportunities.
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{
                width: "100%",
                maxWidth: 520,
                mx: "auto",
              }}
            >
              <TextField
                fullWidth
                size="small"
                type="email"
                placeholder="Enter your email"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#ffffff",
                    backgroundColor: "#1F2937",
                    fontSize: 14,
                    "& fieldset": {
                      borderColor: "#374151",
                    },
                    "&:hover fieldset": {
                      borderColor: "#60A5FA",
                    },
                  },
                  "& input::placeholder": {
                    color: "#9CA3AF",
                    opacity: 1,
                  },
                }}
              />

              <Button
                variant="contained"
                sx={{
                  background:
                    "linear-gradient(to right, #2563EB, #7C3AED)",
                  px: 3,
                  py: 1,
                  whiteSpace: "nowrap",
                  textTransform: "none",
                  fontWeight: 600,
                  width: { xs: "100%", sm: "auto" },
                  "&:hover": {
                    background:
                      "linear-gradient(to right, #1D4ED8, #6D28D9)",
                  },
                }}
              >
                Subscribe
              </Button>
            </Stack>
          </Box>
        </Box>

        {/* BOTTOM FOOTER - CENTERED */}
        <Box
          sx={{
            borderTop: "1px solid #374151",
            pt: { xs: 2.5, md: 3 },
            pb: 1,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: 2,
          }}
        >

          {/* COPYRIGHT */}
          <Typography
            sx={{
              color: "#9CA3AF",
              fontSize: { xs: 11, sm: 13 },
              textAlign: "center",
            }}
          >
            © {currentYear} AWS Fusion. All rights reserved.
          </Typography>

          {/* SOCIAL ICONS */}
          <Stack
            direction="row"
            spacing={{ xs: 2.5, sm: 3 }}
            justifyContent="center"
            alignItems="center"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    color: "#9CA3AF",
                    fontSize: "22px",
                    display: "flex",
                    alignItems: "center",
                    textDecoration: "none",
                    transition: "color 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = social.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#9CA3AF";
                  }}
                >
                  <Icon />
                </motion.a>
              );
            })}
          </Stack>

          {/* PRIVACY AND TERMS */}
          <Stack
            direction="row"
            spacing={{ xs: 1, sm: 2 }}
            justifyContent="center"
            alignItems="center"
            flexWrap="wrap"
          >
            <Link
              href="#"
              underline="none"
              sx={{
                color: "#9CA3AF",
                fontSize: { xs: 11, sm: 13 },
                "&:hover": {
                  color: "#ffffff",
                },
              }}
            >
              Privacy Policy
            </Link>

            <Typography sx={{ color: "#6B7280" }}>
              |
            </Typography>

            <Link
              href="#"
              underline="none"
              sx={{
                color: "#9CA3AF",
                fontSize: { xs: 11, sm: 13 },
                "&:hover": {
                  color: "#ffffff",
                },
              }}
            >
              Terms of Service
            </Link>
          </Stack>

        </Box>

      </Container>
    </Box>
  );
}

export default Footer;