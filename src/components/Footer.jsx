// src/components/Footer.jsx
import React from "react";
import { Box, Typography, Link } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        mt: 6,
        py: 2,
        borderTop: "1px solid",
        borderColor: "divider",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1,
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
        }}
      >
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
          }}
        >
          Price data provided by
        </Typography>

        <Link
          href="https://www.coingecko.com"
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          sx={{
            fontWeight: 600,
            color: "#4caf50", 
          }}
        >
          CoinGecko
        </Link>
      </Box>
    </Box>
  );
};

export default Footer;
