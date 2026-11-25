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
  Divider,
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
        { name: "AWS Cloud Solutions", path: "/services" },
        { name: "Linux Administration", path: "/services" },
        { name: "Cloud Security", path: "/services" },
        { name: "DevOps Consulting", path: "/services" },
      ],
    },
    {
      title: "Training",
      links: [
        { name: "AWS Certification", path: "/services" },
        { name: "Linux Professional", path: "/services" },
        { name: "Corporate Training", path: "/services" },
        { name: "Workshops", path: "/services" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", path: "/about" },
        { name: "Our Team", path: "/team" },
        { name: "Careers", path: "/careers" },
        { name: "Contact", path: "/contact" },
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

  return (
    <Box
      component="footer"
      sx={{
        background: "#111827",
        color: "#fff",
        pt: 7,
        pb: 2,
      }}
    >
      <Container maxWidth="lg">

        {/* Main Footer */}
        <Grid container spacing={5}>

          {/* Company Information */}
          <Grid size={{ xs: 12, md: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Stack direction="row" alignItems="center" spacing={2} mb={3}>
                <Box
                  component="img"
                  src="/AWSlogo.jpeg"
                  alt="AWS Fusion Logo"
                  sx={{
                    width: 75,
                    height: 65,
                    objectFit: "contain",
                  }}
                />

                <Typography variant="h5" fontWeight="bold">
                  AWS Fusion
                </Typography>
              </Stack>

              <Typography
                sx={{
                  color: "#9CA3AF",
                  lineHeight: 1.8,
                  mb: 3,
                }}
              >
                Empowering businesses and individuals with comprehensive
                AWS and Linux training solutions.
              </Typography>

              <Stack spacing={2}>

                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Email sx={{ color: "#60A5FA" }} />
                  <Typography color="#9CA3AF">
                    awsfusion.cloud@gmail.com
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Phone sx={{ color: "#60A5FA" }} />
                  <Typography color="#9CA3AF">
                    +91 7030043927
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={1.5} alignItems="center">
                  <LocationOn sx={{ color: "#60A5FA" }} />
                  <Typography color="#9CA3AF">
                    Pune, Maharashtra, India
                  </Typography>
                </Stack>

              </Stack>
            </motion.div>
          </Grid>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <Grid size={{ xs: 12, sm: 4, md: 2.66 }} key={section.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Typography variant="h6" fontWeight="bold" mb={3}>
                  {section.title}
                </Typography>

                <Stack spacing={2}>
                  {section.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.path}
                      underline="none"
                      sx={{
                        color: "#9CA3AF",
                        transition: "0.3s",
                        "&:hover": {
                          color: "#fff",
                          pl: 0.5,
                        },
                      }}
                    >
                      {link.name}
                    </Link>
                  ))}
                </Stack>
              </motion.div>
            </Grid>
          ))}

        </Grid>

        {/* Newsletter */}
        <Box
          sx={{
            borderTop: "1px solid #374151",
            borderBottom: "1px solid #374151",
            py: 4,
            my: 5,
          }}
        >
          <Grid container spacing={3} alignItems="center">

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h5" fontWeight="bold" mb={1}>
                Stay Updated
              </Typography>

              <Typography color="#9CA3AF">
                Subscribe to our newsletter for the latest AWS updates
                and training opportunities.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
              >
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Enter your email"
                  type="email"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      color: "#fff",
                      backgroundColor: "#1F2937",
                      "& fieldset": {
                        borderColor: "#374151",
                      },
                    },
                  }}
                />

                <Button
                  variant="contained"
                  sx={{
                    background: "linear-gradient(to right, #2563EB, #7C3AED)",
                    px: 3,
                    whiteSpace: "nowrap",
                  }}
                >
                  Subscribe
                </Button>
              </Stack>
            </Grid>

          </Grid>
        </Box>

        {/* Bottom Footer */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={3}
        >
          <Typography variant="body2" color="#9CA3AF">
            © {currentYear} AWS Fusion. All rights reserved.
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            alignItems="center"
          >

            {/* Social Icons */}
            <Stack direction="row" spacing={2.5}>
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

            {/* Legal Links */}
            <Stack direction="row" spacing={1.5}>
              <Link
                href="#"
                underline="none"
                color="#9CA3AF"
                sx={{ "&:hover": { color: "#fff" } }}
              >
                Privacy Policy
              </Link>

              <Typography color="#6B7280">|</Typography>

              <Link
                href="#"
                underline="none"
                color="#9CA3AF"
                sx={{ "&:hover": { color: "#fff" } }}
              >
                Terms of Service
              </Link>
            </Stack>

          </Stack>
        </Stack>

      </Container>
    </Box>
  );
}

export default Footer;