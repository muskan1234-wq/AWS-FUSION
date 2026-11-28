import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Dialog,
  IconButton,
  Chip,
} from "@mui/material";

import { motion, AnimatePresence } from "framer-motion";

import {
  X,
  ArrowUpRight,
  Sparkles,
  ZoomIn,
  Image as ImageIcon,
} from "lucide-react";

const categories = [
  "All",
  "Artificial Intelligence",
  "Cloud Computing",
  "Development",
  "Cyber Security",
];

const galleryData = [
  {
    id: 1,
    title: "Artificial Intelligence",
    category: "Artificial Intelligence",
    description: "Exploring intelligent solutions and AI-powered innovation.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000",
    size: "large",
  },
  {
    id: 2,
    title: "Cloud Infrastructure",
    category: "Cloud Computing",
    description: "Building scalable and reliable cloud environments.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900",
    size: "normal",
  },
  {
    id: 3,
    title: "Modern Development",
    category: "Development",
    description: "Creating innovative digital experiences.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    size: "normal",
  },
  {
    id: 4,
    title: "Cyber Security",
    category: "Cyber Security",
    description: "Protecting digital systems with modern security.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900",
    size: "normal",
  },
  {
    id: 5,
    title: "Digital Innovation",
    category: "Artificial Intelligence",
    description: "Transforming ideas into intelligent solutions.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
    size: "normal",
  },
  {
    id: 6,
    title: "Team Collaboration",
    category: "Development",
    description: "Working together to create something extraordinary.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900",
    size: "large",
  },
  {
    id: 7,
    title: "Technology Workspace",
    category: "Cloud Computing",
    description: "Where technology meets creativity.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
    size: "normal",
  },
  {
    id: 8,
    title: "Future of Technology",
    category: "Artificial Intelligence",
    description: "Discovering possibilities through innovation.",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900",
    size: "normal",
  },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryData
      : galleryData.filter(
          (item) => item.category === activeCategory
        );

  return (
    <Box sx={{ bgcolor: "#f4f8ff", minHeight: "100vh", overflow: "hidden" }}>

      {/* HERO SECTION */}

      <Box
        sx={{
          position: "relative",
          background:
            "linear-gradient(115deg, #1e3a8a 0%, #1d4ed8 55%, #3b82f6 100%)",
          
          py: { xs: 9, md: 13 },
          overflow: "hidden",
        }}
      >
        {/* Background Effects */}

        <Box
          sx={{
            position: "absolute",
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "rgba(0,180,255,0.16)",
            filter: "blur(90px)",
            top: -100,
            right: -70,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(80,100,255,0.18)",
            filter: "blur(100px)",
            bottom: -150,
            left: "15%",
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>

          <Box sx={{ maxWidth: 800 }}>

            <Chip
              icon={<Sparkles size={15} color="#60d8ff" />}
              label="EXPLORE OUR WORLD"
              sx={{
                mb: 3,
                color: "#a9eaff",
                bgcolor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(120,210,255,0.25)",
                fontWeight: 700,
                letterSpacing: 1.5,
                px: 1,
              }}
            />

            <Typography
              component={motion.h1}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              sx={{
                color: "#fff",
                fontWeight: 800,
                fontSize: { xs: "39px", sm: "52px", md: "68px" },
                lineHeight: 1.15,
                mb: 2.5,
              }}
            >
              Discover Our
              <Box
                component="span"
                sx={{
                  display: "block",
                  background:
                    "linear-gradient(90deg, #55d9ff, #8aabff)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Digital Universe.
              </Box>
            </Typography>

            <Typography
              sx={{
                color: "#c2d5ef",
                fontSize: { xs: "14px", md: "17px" },
                lineHeight: 1.9,
                maxWidth: 650,
              }}
            >
              Explore the world of AWS Fusion through technology,
              creativity, innovation and intelligent digital solutions.
            </Typography>

            <Button
              onClick={() =>
                document.getElementById("gallery-content")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              endIcon={<ArrowUpRight size={18} />}
              sx={{
                mt: 4,
                px: 3.5,
                py: 1.5,
                borderRadius: "10px",
                textTransform: "none",
                fontWeight: 700,
                color: "#092344",
                bgcolor: "#66dcff",
                "&:hover": {
                  bgcolor: "#fff",
                  transform: "translateY(-3px)",
                },
                transition: "0.3s",
              }}
            >
              Explore Gallery
            </Button>

          </Box>
        </Container>
      </Box>

      {/* GALLERY CONTENT */}

      <Container
        maxWidth="lg"
        id="gallery-content"
        sx={{ py: { xs: 7, md: 10 } }}
      >

        {/* Section Heading */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "flex-end" },
            flexDirection: { xs: "column", md: "row" },
            gap: 3,
            mb: 5,
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#2878d8",
                fontSize: "13px",
                fontWeight: 800,
                letterSpacing: 2,
                mb: 1.5,
              }}
            >
              OUR COLLECTION
            </Typography>

            <Typography
              sx={{
                color: "#10294c",
                fontSize: { xs: "29px", md: "39px" },
                fontWeight: 800,
              }}
            >
              Moments of Innovation
            </Typography>

            <Typography
              sx={{
                color: "#718198",
                mt: 1.5,
                fontSize: "15px",
              }}
            >
              A closer look at our technology and creative journey.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "#52708f",
            }}
          >
            <ImageIcon size={20} />
            <Typography fontWeight={700} fontSize="14px">
              {filteredImages.length} Images
            </Typography>
          </Box>
        </Box>

        {/* FILTER BUTTONS */}

        <Box
          sx={{
            display: "flex",
            gap: 1.3,
            flexWrap: "wrap",
            mb: 5,
          }}
        >
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setActiveCategory(category)}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                fontSize: "13px",
                borderRadius: "30px",
                px: 2.5,
                py: 1,
                bgcolor:
                  activeCategory === category ? "#1556a0" : "#fff",
                color:
                  activeCategory === category ? "#fff" : "#526781",
                border: "1px solid",
                borderColor:
                  activeCategory === category ? "#1556a0" : "#dce7f5",
                boxShadow:
                  activeCategory === category
                    ? "0 5px 15px rgba(21,86,160,0.2)"
                    : "none",
                "&:hover": {
                  bgcolor:
                    activeCategory === category ? "#0d417d" : "#eaf3ff",
                },
              }}
            >
              {category}
            </Button>
          ))}
        </Box>

        {/* IMAGE GRID */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((item, index) => (
              <Box
                key={item.id}
                component={motion.div}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                onClick={() => setSelectedImage(item)}
                sx={{
                  position: "relative",
                  height: { xs: 260, sm: 270, md: 290 },
                  borderRadius: "17px",
                  overflow: "hidden",
                  cursor: "pointer",
                  bgcolor: "#dce9f8",
                  boxShadow: "0 8px 25px rgba(20,60,110,0.09)",
                  "&:hover img": {
                    transform: "scale(1.09)",
                  },
                  "&:hover .image-overlay": {
                    opacity: 1,
                  },
                }}
              >
                <Box
                  component="img"
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s ease",
                  }}
                />

                {/* Image Overlay */}

                <Box
                  className="image-overlay"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    p: 2.5,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    background:
                      "linear-gradient(transparent 25%, rgba(5,22,48,0.92))",
                    opacity: { xs: 1, md: 0 },
                    transition: "0.35s",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box>
                      <Typography
                        sx={{
                          color: "#72dfff",
                          fontSize: "11px",
                          fontWeight: 700,
                          letterSpacing: 1,
                          mb: 1,
                        }}
                      >
                        {item.category.toUpperCase()}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#fff",
                          fontSize: "20px",
                          fontWeight: 800,
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#d0deef",
                          fontSize: "12px",
                          mt: 0.8,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: "50%",
                        bgcolor: "#64d9ff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#10294c",
                        flexShrink: 0,
                      }}
                    >
                      <ZoomIn size={21} />
                    </Box>
                  </Box>
                </Box>
              </Box>
            ))}
          </AnimatePresence>
        </Box>

        {/* BOTTOM CTA */}

        <Box
          sx={{
            mt: 10,
            p: { xs: 3, md: 5 },
            borderRadius: "22px",
            background:
            "linear-gradient(115deg, #1e3a8a 0%, #1d4ed8 55%, #3b82f6 100%)",
          
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexDirection: { xs: "column", md: "row" },
            gap: 3,
            overflow: "hidden",
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#fff",
                fontWeight: 800,
                fontSize: { xs: "23px", md: "30px" },
                mb: 1,
              }}
            >
              Let's Build Something Amazing.
            </Typography>

            <Typography sx={{ color: "#c4d9f5", fontSize: "14px" }}>
              Have an innovative idea? Let's turn it into reality.
            </Typography>
          </Box>

          <Button
            href="/contact"
            endIcon={<ArrowUpRight size={18} />}
            sx={{
              bgcolor: "#66dcff",
              color: "#092344",
              px: 3,
              py: 1.4,
              borderRadius: "10px",
              fontWeight: 800,
              textTransform: "none",
              whiteSpace: "nowrap",
              "&:hover": {
                bgcolor: "#fff",
              },
            }}
          >
            Contact Us
          </Button>
        </Box>

      </Container>

      {/* IMAGE PREVIEW DIALOG */}

      <Dialog
        open={Boolean(selectedImage)}
        onClose={() => setSelectedImage(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: "#081b35",
            borderRadius: "16px",
            overflow: "hidden",
          },
        }}
      >
        {selectedImage && (
          <Box sx={{ position: "relative", p: 1.5 }}>

            <IconButton
              onClick={() => setSelectedImage(null)}
              sx={{
                position: "absolute",
                right: 18,
                top: 18,
                zIndex: 2,
                color: "#fff",
                bgcolor: "rgba(0,0,0,0.55)",
                "&:hover": {
                  bgcolor: "#1556a0",
                },
              }}
            >
<X />
            </IconButton>

            <Box
              component="img"
              src={selectedImage.image}
              alt={selectedImage.title}
              sx={{
                width: "100%",
                maxHeight: "70vh",
                objectFit: "contain",
                borderRadius: "10px",
              }}
            />

            <Box sx={{ px: 2, py: 2 }}>
              <Typography
                sx={{
                  color: "#70dfff",
                  fontSize: "12px",
                  fontWeight: 700,
                  mb: 1,
                }}
              >
                {selectedImage.category}
              </Typography>

              <Typography
                sx={{
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: "22px",
                }}
              >
                {selectedImage.title}
              </Typography>

              <Typography sx={{ color: "#c4d9f5", mt: 1 }}>
                {selectedImage.description}
              </Typography>
            </Box>
          </Box>
        )}
      </Dialog>

    </Box>
  );
};

export default Gallery;