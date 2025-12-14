import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { SingleCoin } from "../api/SingleCoin";
import { Box, Typography, CircularProgress } from "@mui/material";

const Sidebar = ({ coinId }) => {
  const [coin, setCoin] = useState(null);
  const currency = useSelector((state) => state.currency.currency);
  const [loading, setLoading] = useState(false);

  const fetchCoin = async () => {
    setLoading(true);
    try {
      const options = {
        method: "GET",
        // headers: { "x-cg-demo-api-key": import.meta.env.VITE_COIN_GECKO_API_KEY },
      };
      const response = await fetch(SingleCoin(coinId));
      const data = await response.json();

      setCoin(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (coinId) fetchCoin();
  }, [coinId]);

  if (loading || !coin) {
    return (
      <Box
        sx={{
          p: 3,
          width: "80%",
          mx: "auto",
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          textAlign: "center",
          bgcolor: "background.paper",
        }}
      >
        <CircularProgress />
        <Typography sx={{ mt: 2 }} color="text.primary">
          Loading coin data...
        </Typography>
      </Box>
    );
  }

  const textStyle = {
    fontFamily: "Montserrat",
    fontWeight: "bold",
    fontSize: 18
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1, 
        width: "100%",
      }}
    >
      {/* image */}
      <Box
        component="img"
        src={coin.image.large}
        alt={coin.name}
        sx={{
          height: 200, 
          width: 200,
          marginBottom: 3
        }}
      />

      {/* coin_name */}
      <Typography
        variant="h4"
        color="#fff"
        sx={{...textStyle, fontWeight: 700, fontSize: 32}}
      >
        {coin.name}
      </Typography>

      {/* Rank */}
      <Typography>
        <Typography
          component="span"
          sx={textStyle}
        >
          Rank:{" "}
        </Typography>

        <Typography
          component="span"
        >
          {coin.market_cap_rank}
        </Typography>
      </Typography>

      {/* price */}
      <Typography variant="h6">

        <Typography
          component="span"
          color="grey.300"
          sx={textStyle}
        >
          Current Price:{" "}
        </Typography>
        
        <Typography component="span">
          {currency === "inr" ? "₹" : "$"}
          {coin.market_data.current_price[currency].toLocaleString()}
        </Typography>
     
      </Typography>

      {/* HIGHEST */}
      <Typography>
        <Typography
          component="span"
          color="green"
          sx={textStyle}
        >
          Highest (24h):{" "}
        </Typography>

        <Typography
          component="span"
          color="green"
        >
          {currency === "inr" ? "₹" : "$"}
          {coin.market_data.high_24h[currency].toLocaleString()}
        </Typography>

      </Typography>

      {/* LOWEST */}
      <Typography variant="body1">
        <Typography
          component="span"
          color="red"
          sx={textStyle}
        >
          Lowest (24h):{" "}
        </Typography>

        <Typography
          component="span"
          color="red"
        >
          {currency === "inr" ? "₹" : "$"}
          {coin.market_data.low_24h[currency].toLocaleString()}
        </Typography>

      </Typography>

    </Box>
  )
};

export default Sidebar;
