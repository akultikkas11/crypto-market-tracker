import React from 'react'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'
import Box from '@mui/material/Box';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Footer from '../components/Footer';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#14161a',
    },
  
    text: {
      primary: '#fff',
    },
  },
});

const Mainlayout = () => {
  return (
    <ThemeProvider theme={darkTheme}>
      <Box
        sx={{
          bgcolor: 'background.default',
          color: 'text.primary',
          minHeight: "100vh",
        }}
      >
        <Header />
        <Outlet />
        <Footer />
      </Box>
    </ThemeProvider>
  )
}

export default Mainlayout