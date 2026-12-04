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
        "The Penguin Cloud Solutions",
        "Linux Administration",
        "Cloud Security",
        "DevOps Consulting",
      ],
    },
    {
      title: "Training",
      links: [
        "The Penguin Certification",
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
      color: "#000000",
    },
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/thepenguin.cloud?lqvp=MTNzN2MzdzJyazR0eA==",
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
        backgroundColor: "#ffffff",
        color: "#000000",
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
  src="/mainlogo.png"
  alt="The Penguin"
  sx={{
    width: { xs: 150, md: 190 },
    height: { xs: 80, md: 80 },
    objectFit: "contain",
    display: "block",
    position: "relative",
    left: { xs: -15, md: -25 },
    top: { xs: -10, md: -15 },
  }}
/>
            </Stack>

           <Typography
  sx={{
    color: "#555555",
    fontSize: { xs: 13, md: 14 },
    lineHeight: 1.8,
    mb: 3,
    maxWidth: 350,
    ml: { xs: -6, md: -7},
  }}
>
  Empowering businesses and individuals with comprehensive
  The Penguin and Linux training solutions.
</Typography>

            <Stack spacing={2}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Email sx={{ color: "#2563EB", fontSize: 19 }} />
                <Typography
                  sx={{
                    color: "#555555",
                    fontSize: { xs: 12, sm: 14 },
                    overflowWrap: "anywhere",
                  }}
                >
                 thepenguin.cloud@gmail.com

                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.5} alignItems="center">
                <Phone sx={{ color: "#2563EB", fontSize: 19 }} />
                <Typography sx={{ color: "#555555", fontSize: 13 }}>
                  +91 7030043937
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.5} alignItems="center">
                <LocationOn sx={{ color: "#2563EB", fontSize: 19 }} />
                <Typography sx={{ color: "#555555", fontSize: 13 }}>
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
                      color: "#000000",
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
                          color: "#555555",
                          fontSize: {
                            xs: 10,
                            sm: 12,
                            md: 14,
                          },
                          lineHeight: 1.6,
                          overflowWrap: "anywhere",
                          transition: "0.3s",
                          "&:hover": {
                            color: "#2563EB",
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

      

        {/* BOTTOM FOOTER - CENTERED */}
        <Box
          sx={{
            borderTop: "1px solid #E5E5E5",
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
              color: "#555555",
              fontSize: { xs: 11, sm: 13 },
              textAlign: "center",
            }}
          >
            © {currentYear} The Penguin. All rights reserved.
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
                    color: "#555555",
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
                    e.currentTarget.style.color = "#555555";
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
                color: "#555555",
                fontSize: { xs: 11, sm: 13 },
                "&:hover": {
                  color: "#2563EB",
                },
              }}
            >
              Privacy Policy
            </Link>

            <Typography sx={{ color: "#888888" }}>
              |
            </Typography>

            <Link
              href="#"
              underline="none"
              sx={{
                color: "#555555",
                fontSize: { xs: 11, sm: 13 },
                "&:hover": {
                  color: "#2563EB",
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