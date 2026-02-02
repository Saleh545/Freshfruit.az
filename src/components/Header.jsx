import React, { useMemo, useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Badge,
  Fade,
  Container,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useTranslation } from "react-i18next";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

const Header = () => {
  const { t, i18n } = useTranslation();
  const [fade, setFade] = useState(false);
  const location = useLocation();

  const changeLanguage = () => {
    setFade(true);

    const nextLang =
      i18n.language === "az" ? "ru" : i18n.language === "ru" ? "en" : "az";

    setTimeout(() => i18n.changeLanguage(nextLang), 300);
    setTimeout(() => setFade(false), 1000);
  };

  // Menyu linkləri
  const navItems = useMemo(
    () => [
      { label: t("menu.home"), to: "/" },
      { label: t("menu.products"), to: "/products" },
      { label: t("menu.about"), to: "/about" },
      { label: t("menu.contact"), to: "/contact" },
    ],
    [t]
  );

  return (
    <>
      {/* Fade overlay */}
      <Fade in={fade} timeout={500}>
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            backgroundColor: "#000",
            zIndex: 2000,
            pointerEvents: "none",
          }}
        />
      </Fade>

      <AppBar position="sticky" elevation={1} sx={{ backgroundColor: "#fff" }}>
        <Container sx={{ maxWidth: "1144px", px: { xs: 2, md: 3 }, py: 1.5 }}>
          <Toolbar
            disableGutters
            sx={{
              minHeight: 72,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            {/* Logo */}
            <Box
              component={NavLink}
              to="/"
              sx={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                textDecoration: "none",
              }}
            >
              <Box component="img" src={logo} alt="logo" sx={{ width: 62 }} />
            </Box>

            {/* Menu */}
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
              {navItems.map((item) => (
                <Button
                  key={item.to}
                  component={NavLink}
                  to={item.to}
                  // NavLink active class verir: "active"
                  sx={{
                    color: "#111",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    fontSize: 13,
                    letterSpacing: 0.6,
                    position: "relative",
                    px: 1.2,
                    "&:hover": { backgroundColor: "transparent", color: "#b89145" },

                    // active olduqda (NavLink .active)
                    "&.active": {
                      color: "#b89145",
                    },

                    // altdakı xətt (underline) — şəkildəki kimi
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      left: 10,
                      right: 10,
                      bottom: 6,
                      height: 2,
                      borderRadius: 999,
                      backgroundColor: "#b89145",
                      transform: "scaleX(0)",
                      transformOrigin: "left",
                      transition: "transform 200ms ease",
                    },
                    "&.active::after": {
                      transform: "scaleX(1)",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            {/* Actions */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Button variant="outlined" size="small" onClick={changeLanguage}>
                {i18n.language.toUpperCase()}
              </Button>

              <IconButton>
                <Badge badgeContent={2} color="success">
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>

              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#2e7d32",
                  "&:hover": { backgroundColor: "#1b5e20" },
                }}
              >
                {t("order")}
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </>
  );
};

export default Header;
