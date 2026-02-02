import React from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Container,
  Paper,
  Grid,
} from "@mui/material";
import {
  AcUnit as FrozenIcon,
  Inventory as VacuumIcon,
  LocalShipping as DeliveryIcon,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

import Header from "../components/Header";
import heroimage from "../assets/heroimage.png";
import alca from "../assets/alca.png";

import useMouseParallax from "../hooks/useMouseParallax";
import useTilt from "../hooks/useTilt";

/* -------------------- Reveal -------------------- */
const Reveal = ({ children, delay = 0, y = 20 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.7, ease: "easeOut", delay }}
  >
    {children}
  </motion.div>
);

/* -------------------- Product Card (tilt hook burada) -------------------- */
const ProductCard = ({ p, t, delay = 0 }) => {
  const tilt = useTilt({ max: 10, scale: 1.03 });

  return (
    <Reveal delay={delay} y={30}>
      <Box
        ref={tilt.ref}
        onMouseMove={tilt.onMove}
        onMouseLeave={tilt.onLeave}
        sx={{
          width: "100%",
          maxWidth: 360,
          borderRadius: 3,
          border: "1px solid rgba(154, 115, 30, 0.35)",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
          p: 2,
          transformStyle: "preserve-3d",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
          willChange: "transform",
        }}
      >
        <Box
          sx={{
            borderRadius: 2.5,
            overflow: "hidden",
            border: "1px solid rgba(215,181,109,0.25)",
            backgroundColor: "#0a0a0a",
            transform: "translateZ(30px)",
          }}
        >
          <Box
            component="img"
            src={p.image}
            alt={p.title}
            sx={{
              width: "100%",
              height: 240,
              objectFit: "cover",
              display: "block",
            }}
          />
        </Box>

        <Box sx={{ pt: 2, textAlign: "center", transform: "translateZ(26px)" }}>
          <Typography sx={{ color: "#fff", fontWeight: 900, mb: 0.5 }}>
            {p.title}
          </Typography>
          <Typography sx={{ color: "#d7b56d", fontWeight: 900, mb: 2 }}>
            {p.price}
          </Typography>

          <Button
            fullWidth
            variant="contained"
            sx={{
              backgroundColor: "#d7b56d",
              color: "#111",
              fontWeight: 900,
              borderRadius: 999,
              py: 1.1,
              "&:hover": { backgroundColor: "#caa457" },
            }}
          >
            {t("bestSellers.addToCart", "Səbətə əlavə et")}
          </Button>
        </Box>

        {/* glow */}
        <Box
          sx={{
            position: "absolute",
            inset: -2,
            background:
              "radial-gradient(circle at top, rgba(215,181,109,0.18), transparent 55%)",
            opacity: 0.7,
            pointerEvents: "none",
          }}
        />
      </Box>
    </Reveal>
  );
};

const Home = () => {
  const { t } = useTranslation();
  const { ref: heroRef, pos } = useMouseParallax(18);

  const features = [
    {
      icon: <FrozenIcon sx={{ color: "#2e7d32", fontSize: 30 }} />,
      title: t("features.shockTitle", "Şok dondurma"),
      desc: t("features.shockDesc", "Dad və vitaminləri qoruyur"),
    },
    {
      icon: <VacuumIcon sx={{ color: "#2e7d32", fontSize: 30 }} />,
      title: t("features.vacuumTitle", "Vakum qablaşdırma"),
      desc: t("features.vacuumDesc", "Təmiz və təhlükəsiz saxlanma"),
    },
    {
      icon: <DeliveryIcon sx={{ color: "#2e7d32", fontSize: 30 }} />,
      title: t("features.deliveryTitle", "Çatdırılma"),
      desc: t("features.deliveryDesc", "Evinizə qədər, vaxtında"),
    },
  ];

  const products = [
    {
      title: t("bestSellers.products.vacuumPlum", "Vakum Alça"),
      price: "25 AZN",
      image: alca,
    },
    {
      title: t("bestSellers.products.frozenPomegranate", "Donmuş Nar"),
      price: "7 AZN",
      image: alca,
    },
    {
      title: t("bestSellers.products.cherryStrawberryMix", "Gilas & Çiyələk Miks"),
      price: "12 AZN",
      image: alca,
    },
  ];

  return (
    <Box sx={{ backgroundColor: "#fff", overflowX: "hidden" }}>
      <Header />

      {/* HERO (mouse parallax) */}
      <Box
        id="home"
        sx={{
          position: "relative",
          width: "100%",
          minHeight: "calc(100vh - 72px)",
          display: "flex",
          alignItems: "center",
          color: "#fff",
          overflow: "hidden",
        }}
      >
        {/* parallax background */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.78), rgba(0,0,0,0.12)), url(${heroimage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translate3d(${pos.x * 0.8}px, ${pos.y * 0.8}px, 0) scale(1.06)`,
            willChange: "transform",
          }}
        />

        {/* subtle glass blob */}
        <Box
          component={motion.div}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            right: { xs: -120, md: -80 },
            top: { xs: 60, md: 40 },
            width: { xs: 260, md: 420 },
            height: { xs: 260, md: 420 },
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.14), rgba(255,255,255,0.03))",
            filter: "blur(1px)",
            border: "1px solid rgba(255,255,255,0.10)",
            transform: `translate3d(${pos.x * 1.2}px, ${pos.y * 1.2}px, 0)`,
            pointerEvents: "none",
          }}
        />

        {/* content */}
        <Container
          sx={{
            maxWidth: "1144px",
            px: { xs: 2, md: 3 },
            position: "relative",
          }}
        >
          <Box sx={{ maxWidth: 640 }}>
            <Reveal>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 900,
                  mb: 2,
                  fontSize: { xs: 34, md: 56 },
                  lineHeight: 1.05,
                }}
              >
                {t("heroTitle")}
              </Typography>
            </Reveal>

            <Reveal delay={0.08}>
              <Typography sx={{ fontSize: 18, mb: 4, opacity: 0.9 }}>
                {t("heroDesc")}
              </Typography>
            </Reveal>

            <Reveal delay={0.14}>
              <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  onClick={() =>
                    document
                      .getElementById("products")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  sx={{
                    backgroundColor: "#7a1736",
                    px: 4,
                    py: 1.5,
                    borderRadius: "30px",
                    "&:hover": { backgroundColor: "#5c1129" },
                  }}
                >
                  {t("catalog")}
                </Button>

                <Button
                  variant="outlined"
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  sx={{
                    color: "#fff",
                    borderColor: "#7a1736",
                    px: 4,
                    py: 1.5,
                    borderRadius: "30px",
                    "&:hover": {
                      borderColor: "#9c1e45",
                      backgroundColor: "rgba(122,23,54,0.1)",
                    },
                  }}
                >
                  {t("prices")}
                </Button>
              </Stack>
            </Reveal>
          </Box>
        </Container>

        <Box
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 90,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0), rgba(255,255,255,1))",
          }}
        />
      </Box>

      {/* FEATURES */}
      <Box id="features" sx={{ py: 7, backgroundColor: "#fff" }}>
        <Container sx={{ maxWidth: "1144px" }}>
          <Grid container spacing={3} justifyContent="center" alignItems="center">
            {features.map((item, index) => (
              <Grid
                key={index}
                item
                xs={12}
                md={4}
                sx={{ display: "flex", justifyContent: "center" }}
              >
                <Reveal delay={index * 0.08}>
                  <Paper
                    elevation={0}
                    sx={{
                      width: "100%",
                      maxWidth: 360,
                      p: 3,
                      display: "flex",
                      alignItems: "center",
                      borderRadius: "16px",
                      backgroundColor: "#fff",
                      border: "1px solid #e0e0e0",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: "#2e7d32",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                        transform: "translateY(-6px)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        backgroundColor: "rgba(46,125,50,0.08)",
                        p: 1.5,
                        borderRadius: "12px",
                        mr: 2,
                        display: "flex",
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 900,
                          color: "#1a1a1a",
                          lineHeight: 1.2,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography sx={{ color: "#666", mt: 0.5, fontSize: "0.9rem" }}>
                        {item.desc}
                      </Typography>
                    </Box>
                  </Paper>
                </Reveal>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* PRODUCTS (3D tilt) */}
      <Box
        id="products"
        sx={{
          py: 9,
          background:
            "radial-gradient(circle at top, #222 0%, #0e0e0e 60%, #070707 100%)",
        }}
      >
        <Container sx={{ maxWidth: "1144px" }}>
          <Reveal>
      <Typography
  variant="h4"
  sx={{
    color: "#d7b56d", // SARI (başlıq)
    fontWeight: 900,
    textTransform: "uppercase",
    letterSpacing: 1,
    mb: 1,
    textAlign: "center",
  }}
>
  {t("productsSection.title")}
</Typography>

<Typography
  sx={{
    color: "rgba(255,255,255,0.85)", // AĞ (alt yazı)
    textAlign: "center",
    mb: 4,
    maxWidth: 700,
    mx: "auto",
  }}
>
  {t("productsSection.subtitle")}
</Typography>


          </Reveal>

          <Grid container spacing={3} justifyContent="center">
            {products.map((p, idx) => (
              <Grid
                key={idx}
                item
                xs={12}
                sm={6}
                md={4}
                sx={{ display: "flex", justifyContent: "center" }}
              >
                <ProductCard p={p} t={t} delay={idx * 0.08} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CONTACT (dummy section) */}
      <Box id="contact" sx={{ py: 8, backgroundColor: "#fff" }}>
        <Container sx={{ maxWidth: "1144px" }}>
          <Reveal>
            <Typography variant="h4" sx={{ fontWeight: 900, mb: 1 }}>
              {t("contactTitle", "Əlaqə")}
            </Typography>
            <Typography sx={{ color: "#666" }}>
              {t(
                "contactDesc",
                "WhatsApp və ya zəng üçün əlaqə məlumatlarını bura əlavə edin."
              )}
            </Typography>
          </Reveal>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
