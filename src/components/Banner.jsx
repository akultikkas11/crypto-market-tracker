import { Box, Container, Typography } from "@mui/material";
import React from "react";
import Carousel from "./Carousel";

const Banner = () => {
  return (
    <Box
      sx={{
        backgroundImage: "url(crypto.png)", // path to your image
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: { xs: 300, sm: 400, md: 400 },
      }}
    >
      <Box sx={{ 
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 4, 
      }}>

        {/* div for text */}
        <Box>
          <Typography
            variant="h2"
            sx={{
              fontWeight: "bold",
              color: "#dfdadaff",
              fontFamily: "Montserrat",
              fontSize: { xs: "2rem", sm: "3rem", md: "4rem" }, 
            }}
          >
            Crypto Vista
          </Typography>
        </Box>

        {/* div for carousel */}
        <Box
          sx = {{width: "100%"}}
        >
          <Carousel />
        </Box>

      </Box>

    </Box>
  );
};

export default Banner;
