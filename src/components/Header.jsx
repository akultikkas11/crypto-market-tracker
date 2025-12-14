import { AppBar, Container, Typography, Toolbar, Select, MenuItem } from '@mui/material'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrency } from '../redux/currencySlice';

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currency = useSelector((state)=> state.currency.currency);

  return (
    <AppBar color='transparent' position='static'>

      <Container>
        <Toolbar>

          <Typography
            onClick={()=> navigate('/')}
            sx = {{
              color: "gold",
              fontWeight: "bold",
              fontSize: 20,
              fontFamily: "Montserrat",
              cursor: "pointer",
              flex: 1,
            }}
          >Crypto Vista</Typography>

          <Select 
            sx = {{
              height: 40,
              width: 90,
            }}
            value={currency}
            onChange={(e)=>dispatch(setCurrency(e.target.value))}
          >
            <MenuItem value={"usd"}>USD</MenuItem>
            <MenuItem value={"inr"}>INR</MenuItem>
          </Select>

        </Toolbar>
      </Container>

    </AppBar>
  )
}

export default Header