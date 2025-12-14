import React from 'react'
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { SingleCoin } from '../api/SingleCoin';
import Sidebar from '../components/Sidebar';
import { Box } from '@mui/material';
import CoinChart from '../components/CoinChart';

const CoinPage = () => {
  const {id} = useParams();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        width: "100%",
        minHeight: "100%",
        // border: "1px dotted gray",
        marginTop: 4,
      }}
    >
      {/* LEFT SIDEBAR */}
        <Box
          sx={{
            width: { xs: "100%", sm: "33.3333%" },
            borderRight: "1px solid white",
            padding: "30px",
            height: "100%"
          }}
        >
          <Sidebar coinId={id} />
        </Box>

      {/* RIGHT SIDE - CHART */}
      <Box
        sx = {{
          // border: "1px dashed gold",
          width: {xs: "100%", sm: "66.6666%"},
          // height: "100%"
          marginLeft: 2,
          marginRight: 4,
        }}
      >
        <CoinChart />

      </Box>

    </Box>
  )
}

export default CoinPage