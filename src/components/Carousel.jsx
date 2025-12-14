import React, { useEffect, useState } from "react";
import { Box, Typography, CircularProgress, useTheme } from "@mui/material";

import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

import { Link } from "react-router-dom";
import { TrendingCoins } from "../api/trending";

import { useSelector } from "react-redux";


const Carousel = () => {
    const [trending, setTrending] = useState([]);
    const currency = useSelector((state)=>state.currency.currency);

    const fetchTrendingCoins = async () => {
      try {
        // const options = {method: 'GET', headers: {'x-cg-demo-api-key': import.meta.env.VITE_COIN_GECKO_API_KEY}};

        const response = await fetch(TrendingCoins());
        if (!response.ok) throw new Error("Failed to fetch trending coins");

        const data = await response.json();
        setTrending(data.coins.map((coinObj) => coinObj.item));

      } catch (error) {
          console.error("Error fetching trending coins:", error);
      }
    };

    useEffect(() => {
        fetchTrendingCoins();
    }, []);

    const items = trending.map((coin) => {
      const price = coin?.data?.price;
      const priceChange = coin?.data?.price_change_percentage_24h?.[currency];
      const profit = (priceChange >= 0);

      return (
      <Link
        key={coin.id}
        to={`/coins/${coin.id}`}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          cursor: "pointer",
          textDecoration: "none",
          color: "#fff",
        }}
      >
          <img
            src={coin.small}
            alt={coin.name}
            height="80"
            style={{ marginBottom: 10 }}
          />

          <Typography variant="body1">
          {coin.symbol.toUpperCase()}{" "}
          <span
              style={{
              color: profit ? "rgb(14,203,129)" : "red",
              fontWeight: 500,
              }}
          >
              {profit && "+"}
              {currency === "usd" ? "$" : "₹"}
              {priceChange?.toFixed(2)}%
          </span>
          </Typography>

          <Typography variant="h6" sx={{ mt: 0.5 }}>
            {"$"}{price?.toFixed(2)}
          </Typography>
      </Link>
      );
    });

  const responsive = {
    0: { items: 2 },
    600: { items: 3 },
    900: { items: 5 },
    1200: { items: 6 },
  };

  if (!trending.length) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 5, mb: 5 }}>
      <AliceCarousel
        mouseTracking
        infinite
        autoPlay
        autoPlayInterval={2000}
        animationDuration={1500}
        disableDotsControls
        disableButtonsControls
        responsive={responsive}
        items={items}
      />
    </Box>
  );
}

export default Carousel;