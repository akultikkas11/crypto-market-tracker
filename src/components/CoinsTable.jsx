import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { CoinList } from '../api/CoinList';
import { Container, TextField, Typography, Box, TableContainer, LinearProgress, TableHead, Table, TableRow, TableCell, TableBody, Select, MenuItem, Pagination } from '@mui/material';
import { setCurrency } from '../redux/currencySlice';
import { useNavigate } from 'react-router-dom';

const CoinsTable = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currency = useSelector((state)=>state.currency.currency)

  const fetchCoins = async ()=>{
    setLoading(true);
    try {
      // const options = {method: 'GET', headers: {'x-cg-demo-api-key': import.meta.env.VITE_COIN_GECKO_API_KEY}};

      const response = await fetch(CoinList(currency));
      const data = await response.json();

      setCoins(data);
    } catch {
      console.error("Error fetching coins", error);
    }
    setLoading(false);
  }

  useEffect(()=>{
    fetchCoins();
  }, [currency]);

  const headerStyle = {
    fontFamily: "Montserrat",
    fontWeight: "700",
    fontSize: 16,
    color: "black"
  };

  const handleSearch = ()=>{
    const cleanSearch = search.trim().toLowerCase();

    return coins.filter(
      (coin)=> 
        coin.name.toLowerCase().includes(cleanSearch) || coin.symbol.toLowerCase().includes(cleanSearch)
    );
  }

  return (

    <Box sx={{marginX: 20}}>
      <Container  sx={{ textAlign: "center"}}>
        <Typography
          variant="h4"
          sx={{ mt: 1, mb: 2, fontFamily: "Montserrat" }}
        >
          Cryptocurrency Prices
        </Typography>

        <TextField 
          label='Search for a Crypto Currency' 
          variant='outlined'
          sx = {{
            width: "100%",
            mb: 2,
          }}
          onChange={(e)=>setSearch(e.target.value)}
          >
        </TextField>

        <TableContainer>
          {loading ? (
            <LinearProgress sx={{bgcolor: 'gold', marginTop:'2', marginBottom:'2'}}/>
          ): (
            <>
              <Table>
                <TableHead sx={{bgcolor: '#fcad03'}}>

                  <TableCell sx ={headerStyle}>Coin</TableCell>

                  <TableCell sx={headerStyle}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      Price

                      <Select
                        size="small"
                        sx={{
                          height: "30px",
                          color: "black",
                          fontWeight: 200,
                          border:"1px solid black",
                          "& .MuiOutlinedInput-notchedOutline": {
                            border: "none",
                          },
                          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                            border: "none",
                          },
                        }}
                        value={currency}
                        onChange={(e)=>dispatch(setCurrency(e.target.value))}
                      >
                        <MenuItem value="usd">USD</MenuItem>
                        <MenuItem value="inr">INR</MenuItem>
                      </Select>
                    </Box>
                  </TableCell>

                  <TableCell sx={headerStyle}>24h Change</TableCell>

                  <TableCell sx={headerStyle}>Market Cap</TableCell>

                </TableHead>

                <TableBody>
                  { 
                    (search.trim() ? handleSearch() : coins)
                    .slice((page-1)*10, (page-1)*10 + 10)
                    .map((coin)=>(
                    
                      <TableRow key={coin.id}>
                          
                          <TableCell 
                            sx={{cursor:'pointer '}}
                            onClick={()=>navigate(`/coins/${coin.id}`)} 
                          >
                            <div className='flex gap-x-4'>
                              <img src={coin.image} alt={coin.name} className='h-[50px]'/>
                              <div className='flex flex-col justify-center'>
                                <span>{coin.name}</span>
                                <span>{coin.symbol.toUpperCase()}</span>
                              </div>
                                 
                            </div>
                          </TableCell>

                          <TableCell>
                            {currency=="usd" ? "$ " : "₹ "}
                            {coin.current_price}
                          </TableCell>

                          <TableCell sx={{
                            color: coin.price_change_percentage_24h > 0 ? "rgb(14, 203, 129)" : "red",
                          }}>
                            {coin.price_change_percentage_24h.toFixed(2) <= 0 ? "" : "+"}
                            {coin.price_change_percentage_24h.toFixed(2)}%
                          </TableCell>

                          <TableCell>
                            {coin.market_cap.toLocaleString()}
                          </TableCell>

                        </TableRow>
                    ))
                  }
                </TableBody>

              </Table>
            </>
          )}
        </TableContainer>

        <Box sx={{
          display: "flex",
          justifyContent: "center"
        }}>
          <Pagination 
            count={((search.trim() ? handleSearch() : coins).length / 10).toFixed(0)}
            sx={{
              padding: 4,
            }}
            onChange={(e, value) => {
              setPage(value);
              window.scroll(0, 450);
            }}
          />
        </Box>

      </Container>
    </Box>
  )
}

export default CoinsTable